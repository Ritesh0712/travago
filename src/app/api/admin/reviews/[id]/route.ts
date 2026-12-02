import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    const review = await prisma.marketplaceReview.findUnique({
      where: { id },
      select: { id: true, creatorId: true },
    });

    if (!review) {
      return NextResponse.json({ error: "Review not found." }, { status: 404 });
    }

    await prisma.marketplaceReview.delete({ where: { id } });

    const remaining = await prisma.marketplaceReview.findMany({
      where: { creatorId: review.creatorId },
      select: { rating: true },
    });

    const newCount = remaining.length;
    const newAvg =
      newCount > 0
        ? Number(
            (
              remaining.reduce((sum, r) => sum + r.rating, 0) / newCount
            ).toFixed(2)
          )
        : 5.0;

    await prisma.creatorProfile.update({
      where: { id: review.creatorId },
      data: {
        ratings: newAvg,
        reviewCount: newCount,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete review error:", error);
    return NextResponse.json(
      { error: "Failed to delete review." },
      { status: 500 }
    );
  }
}
