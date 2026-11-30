import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const { bookingId, rating, comment } = body;

    if (!bookingId || !rating || !comment) {
      return NextResponse.json(
        { error: "Booking ID, rating, and review comment are required." },
        { status: 400 }
      );
    }

    const booking = await prisma.marketplaceBooking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    if (booking.clientUserId !== auth.user.id) {
      return NextResponse.json(
        { error: "Only the hiring client can leave a review for this booking." },
        { status: 403 }
      );
    }

    const review = await prisma.marketplaceReview.create({
      data: {
        bookingId,
        creatorId: booking.creatorId,
        userId: auth.user.id,
        rating: Math.min(5, Math.max(1, parseInt(rating))),
        comment: comment.trim(),
      },
    });

    // Update creator average rating
    const allReviews = await prisma.marketplaceReview.findMany({
      where: { creatorId: booking.creatorId },
      select: { rating: true },
    });
    const avg =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;

    await prisma.creatorProfile.update({
      where: { id: booking.creatorId },
      data: {
        ratings: parseFloat(avg.toFixed(2)),
        reviewCount: allReviews.length,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("POST /api/marketplace/reviews error:", error);
    return NextResponse.json(
      { error: "Failed to submit review." },
      { status: 500 }
    );
  }
}
