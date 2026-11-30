import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role"); // "client" | "creator"

    const creator = await prisma.creatorProfile.findUnique({
      where: { userId: auth.user.id },
    });

    const where: any = {};
    if (role === "creator" && creator) {
      where.creatorId = creator.id;
    } else {
      where.clientUserId = auth.user.id;
    }

    const bookings = await prisma.marketplaceBooking.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        creator: {
          select: {
            id: true,
            slug: true,
            displayName: true,
            primaryCategory: true,
            profileImage: true,
            city: true,
            state: true,
            isVerified: true,
          },
        },
        client: {
          select: {
            id: true,
            name: true,
            email: true,
            profilePhoto: true,
          },
        },
        service: true,
        review: true,
      },
    });

    return NextResponse.json({ bookings });
  } catch (error) {
    console.error("GET /api/marketplace/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const {
      creatorId,
      serviceId,
      title,
      location,
      startDate,
      requirements,
      totalAmount,
      bookingType,
      campaignId,
    } = body;

    if (!creatorId || !title || !location || !startDate || !totalAmount) {
      return NextResponse.json(
        { error: "Missing required booking fields." },
        { status: 400 }
      );
    }

    const creator = await prisma.creatorProfile.findUnique({
      where: { id: creatorId },
    });

    if (!creator) {
      return NextResponse.json(
        { error: "Creator not found." },
        { status: 404 }
      );
    }

    // Platform commission is 10%
    const total = parseFloat(totalAmount);
    const platformFee = Math.round(total * 0.1);
    const creatorEarnings = total - platformFee;

    const booking = await prisma.marketplaceBooking.create({
      data: {
        creatorId,
        serviceId: serviceId || null,
        clientUserId: auth.user.id,
        bookingType: bookingType || "Direct",
        campaignId: campaignId || null,
        title,
        location,
        startDate,
        requirements: requirements || "Custom Travel Creator Assignment",
        totalAmount: total,
        platformFee,
        creatorEarnings,
        status: "Pending",
        paymentStatus: "Unpaid",
      },
      include: {
        creator: true,
        service: true,
      },
    });

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error) {
    console.error("POST /api/marketplace/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to create booking request." },
      { status: 500 }
    );
  }
}
