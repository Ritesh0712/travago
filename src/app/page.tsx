import { prisma } from "@/lib/prisma";
import { parseTripItinerary } from "@/lib/trips";
import { CreatorCardData } from "@/components/CreatorCard";
import { HomeClient } from "@/components/HomeClient";
import { getLiveTopDestinations } from "@/lib/top-destinations";
import { getPlatformSettings } from "@/lib/platform-settings";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [
    heroSlides,
    rawCreators,
    allCreatorsCount,
    featuredCampaigns,
    featuredProducts,
    approvedTrips,
    approvedTripsCount,
    recentReviews,
    topDestData,
    platformSettings,
  ] = await Promise.all([
    prisma.heroSlide.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.creatorProfile.findMany({
      take: 4,
      include: {
        services: { take: 1 },
        portfolios: { take: 3 },
      },
      orderBy: [{ ratings: "desc" }, { createdAt: "desc" }],
    }),
    prisma.creatorProfile.findMany({
      select: { state: true, startingPrice: true },
    }),
    prisma.campaign.findMany({
      take: 3,
      where: { status: "Open" },
      include: {
        business: {
          select: {
            companyName: true,
            brandType: true,
            logo: true,
            city: true,
            state: true,
            isVerified: true,
          },
        },
        _count: { select: { applications: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.affiliateProduct.findMany({
      take: 3,
      orderBy: { createdAt: "desc" },
    }),
    prisma.tripPackage.findMany({
      where: { status: "Approved" },
      take: 3,
      include: {
        planner: { select: { name: true, profilePhoto: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.tripPackage.count({
      where: { status: "Approved" },
    }),
    prisma.marketplaceReview.findMany({
      take: 3,
      include: {
        user: { select: { name: true, profilePhoto: true } },
        creator: { select: { displayName: true, city: true, primaryCategory: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    getLiveTopDestinations(8),
    getPlatformSettings(),
  ]);

  const featuredCreators: CreatorCardData[] = rawCreators.map((c) => ({
    id: c.id,
    slug: c.slug,
    displayName: c.displayName,
    tagline: c.tagline,
    bio: c.bio,
    primaryCategory: c.primaryCategory,
    city: c.city,
    state: c.state,
    startingPrice: c.startingPrice,
    profileImage: c.profileImage,
    coverImage: c.coverImage,
    instagramHandle: c.instagramHandle,
    instagramFollowers: c.instagramFollowers,
    youtubeHandle: c.youtubeHandle,
    youtubeSubscribers: c.youtubeSubscribers,
    ratings: c.ratings,
    reviewCount: c.reviewCount,
    isVerified: c.isVerified,
    featured: c.featured,
    portfolios: c.portfolios.map((p) => ({
      id: p.id,
      mediaUrl: p.mediaUrl,
      thumbnailUrl: p.thumbnailUrl,
      mediaType: p.mediaType,
      title: p.title,
      category: p.category,
      location: p.location,
    })),
    services: c.services.map((s) => ({
      id: s.id,
      title: s.title,
      price: s.price,
    })),
  }));

  const stateCreatorCounts = allCreatorsCount.reduce<Record<string, number>>(
    (acc, item) => {
      acc[item.state] = (acc[item.state] || 0) + 1;
      return acc;
    },
    {}
  );

  const mappedTrips = approvedTrips.map((trip) => ({
    id: trip.id,
    title: trip.title,
    originCity: trip.originCity,
    destination: trip.destination,
    state: trip.state,
    durationDays: trip.durationDays,
    coverImage: trip.coverImage,
    summary: trip.summary,
    days: parseTripItinerary(trip.itinerary),
    plannerName: trip.planner.name,
    plannerPhoto: trip.planner.profilePhoto,
  }));

  const mappedCampaigns = featuredCampaigns.map((camp) => ({
    id: camp.id,
    title: camp.title,
    destination: camp.destination,
    state: camp.state,
    description: camp.description,
    categoryRequired: camp.categoryRequired,
    budget: camp.budget,
    deliverables: camp.deliverables,
    isSponsoredTrip: camp.isSponsoredTrip,
  }));

  const mappedReviews = recentReviews.map((rev) => ({
    id: rev.id,
    rating: rev.rating,
    comment: rev.comment,
    userName: rev.user.name,
    creatorName: rev.creator.displayName,
    creatorCity: rev.creator.city,
  }));

  const mappedProducts = featuredProducts.map((p) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    image: p.image,
    price: p.price,
    affiliateLink: p.affiliateLink,
    category: p.category,
  }));

  return (
    <HomeClient
      heroSlides={heroSlides}
      approvedTrips={mappedTrips}
      approvedTripsCount={approvedTripsCount}
      featuredCreators={featuredCreators}
      totalCreatorsCount={allCreatorsCount.length}
      stateCreatorCounts={stateCreatorCounts}
      topDestinations={topDestData.topDestinations}
      topDestinationsMode={topDestData.mode}
      commissionRate={platformSettings.commissionRate}
      creatorEarningsRate={platformSettings.creatorEarningsRate}
      featuredCampaigns={mappedCampaigns}
      recentReviews={mappedReviews}
      featuredProducts={mappedProducts}
    />
  );
}
