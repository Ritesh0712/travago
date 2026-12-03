import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { parseGalleryImages, parseTripItinerary } from "@/lib/trips";
import { getPlatformSettings } from "@/lib/platform-settings";
import { getLiveTopDestinations } from "@/lib/top-destinations";

export async function GET() {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const [
      users,
      products,
      tripPackages,
      tripBookings,
      heroSlides,
      partnerApplications,
      creators,
      businesses,
      campaigns,
      marketplaceBookings,
      coupons,
      reviews,
      campaignApplications,
    ] = await Promise.all([
      prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          profilePhoto: true,
          role: true,
          isVerified: true,
          verifiedAt: true,
          verificationDocType: true,
          verificationDocNumber: true,
          createdAt: true,
          creatorProfile: { select: { id: true, slug: true, isVerified: true } },
          businessProfile: { select: { id: true, companyName: true, isVerified: true } },
          partnerApplications: {
            select: {
              id: true,
              type: true,
              status: true,
              documentType: true,
              documentNumber: true,
              createdAt: true,
            },
            orderBy: { createdAt: "desc" },
            take: 1,
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.affiliateProduct.findMany({
        orderBy: { createdAt: "desc" },
      }),
      prisma.tripPackage.findMany({
        include: {
          planner: {
            select: { id: true, name: true, email: true, profilePhoto: true },
          },
          _count: { select: { bookings: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.tripBooking.findMany({
        include: {
          trip: {
            select: {
              id: true,
              title: true,
              originCity: true,
              destination: true,
              state: true,
              price: true,
              durationDays: true,
            },
          },
          user: {
            select: { id: true, name: true, email: true, phone: true },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.heroSlide.findMany({
        orderBy: { sortOrder: "asc" },
      }),
      prisma.partnerApplication.findMany({
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              phone: true,
              role: true,
              profilePhoto: true,
              isVerified: true,
              verifiedAt: true,
              createdAt: true,
              creatorProfile: { select: { id: true, slug: true, displayName: true, isVerified: true } },
              businessProfile: { select: { id: true, companyName: true, isVerified: true } },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.creatorProfile.findMany({
        include: {
          user: { select: { id: true, name: true, email: true, phone: true } },
          services: true,
          _count: { select: { bookings: true, reviews: true, applications: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.businessProfile.findMany({
        include: {
          user: { select: { id: true, name: true, email: true, phone: true } },
          _count: { select: { campaigns: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.campaign.findMany({
        include: {
          business: {
            select: { id: true, companyName: true, brandType: true, city: true, isVerified: true },
          },
          _count: { select: { applications: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.marketplaceBooking.findMany({
        include: {
          creator: {
            select: { id: true, displayName: true, primaryCategory: true, profileImage: true, user: { select: { name: true, email: true } } },
          },
          client: {
            select: { id: true, name: true, email: true, phone: true },
          },
          service: {
            select: { id: true, title: true, price: true },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.coupon.findMany({
        orderBy: { createdAt: "desc" },
      }),
      prisma.marketplaceReview.findMany({
        include: {
          user: { select: { id: true, name: true, email: true } },
          creator: { select: { id: true, displayName: true, slug: true, city: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.campaignApplication.findMany({
        include: {
          campaign: { select: { id: true, title: true, destination: true, budget: true } },
          creator: { select: { id: true, displayName: true, slug: true, city: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    const tripRevenue = tripBookings
      .filter((b) => b.paymentStatus === "Paid")
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const marketplaceRevenue = marketplaceBookings
      .filter((b) => ["Paid", "EscrowPaid", "Disbursed", "Completed"].includes(b.paymentStatus) || ["Completed", "InProgress"].includes(b.status))
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const platformCommission = marketplaceBookings
      .filter((b) => ["Paid", "EscrowPaid", "Disbursed", "Completed"].includes(b.paymentStatus))
      .reduce((sum, b) => sum + b.platformFee, 0);

    const escrowBalance = marketplaceBookings
      .filter((b) => b.paymentStatus === "EscrowPaid")
      .reduce((sum, b) => sum + b.creatorEarnings, 0);

    const pendingTripsCount = tripPackages.filter(
      (t) => t.status === "Pending Review"
    ).length;

    const pendingPartnersCount = partnerApplications.filter(
      (a) => a.status === "Pending Review"
    ).length;

    const totalGMV = tripRevenue + marketplaceRevenue;
    const [platformSettings, topDestinationsData] = await Promise.all([
      getPlatformSettings(),
      getLiveTopDestinations(8),
    ]);

    return NextResponse.json({
      platformSettings,
      topDestinationsData,
      stats: {
        usersCount: users.length,
        creatorsCount: creators.length,
        businessesCount: businesses.length,
        campaignsCount: campaigns.length,
        marketplaceBookingsCount: marketplaceBookings.length,
        bookingsCount: tripBookings.length + marketplaceBookings.length,
        productsCount: products.length,
        tripsCount: tripPackages.length,
        pendingTripsCount,
        pendingPartnersCount,
        slidesCount: heroSlides.length,
        totalRevenue: totalGMV,
        totalGMV,
        platformCommission,
        escrowBalance,
      },
      users,
      creators,
      businesses,
      campaigns,
      marketplaceBookings,
      products,
      heroSlides,
      partnerApplications,
      coupons,
      tripBookings,
      reviews,
      campaignApplications,
      tripPackages: tripPackages.map((t) => ({
        ...t,
        itinerary: parseTripItinerary(t.itinerary),
        galleryImages: parseGalleryImages(t.galleryImages),
        bookingCount: t._count.bookings,
      })),
    });
  } catch (error) {
    console.error("Admin overview error:", error);
    return NextResponse.json(
      { error: "Failed to load admin overview." },
      { status: 500 }
    );
  }
}
