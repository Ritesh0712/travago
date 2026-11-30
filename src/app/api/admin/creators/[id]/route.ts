import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    const creator = await prisma.creatorProfile.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        services: true,
        portfolios: true,
        _count: { select: { bookings: true, reviews: true, applications: true } },
      },
    });

    if (!creator) {
      return NextResponse.json({ error: "Creator not found." }, { status: 404 });
    }

    return NextResponse.json({ creator });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch creator." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    const body = await req.json();

    const data: Record<string, unknown> = {};

    if (body.displayName !== undefined) data.displayName = String(body.displayName).trim();
    if (body.primaryCategory !== undefined) data.primaryCategory = String(body.primaryCategory).trim();
    if (body.city !== undefined) data.city = String(body.city).trim();
    if (body.state !== undefined) data.state = String(body.state).trim();
    if (body.startingPrice !== undefined) data.startingPrice = Number(body.startingPrice) || 0;
    if (body.bio !== undefined) data.bio = String(body.bio).trim();
    if (body.tagline !== undefined) data.tagline = String(body.tagline).trim();
    if (body.languages !== undefined) data.languages = String(body.languages).trim();
    if (body.instagramHandle !== undefined) data.instagramHandle = body.instagramHandle ? String(body.instagramHandle).trim() : null;
    if (body.instagramFollowers !== undefined) data.instagramFollowers = Number(body.instagramFollowers) || 0;
    if (body.youtubeHandle !== undefined) data.youtubeHandle = body.youtubeHandle ? String(body.youtubeHandle).trim() : null;
    if (body.youtubeSubscribers !== undefined) data.youtubeSubscribers = Number(body.youtubeSubscribers) || 0;
    if (body.isVerified !== undefined) data.isVerified = Boolean(body.isVerified);
    if (body.featured !== undefined) data.featured = Boolean(body.featured);
    if (body.status !== undefined) data.status = String(body.status).trim();
    if (body.profileImage !== undefined) data.profileImage = String(body.profileImage).trim();
    if (body.coverImage !== undefined) data.coverImage = String(body.coverImage).trim();

    const updated = await prisma.creatorProfile.update({
      where: { id },
      data,
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    return NextResponse.json({ creator: updated });
  } catch (error) {
    console.error("Admin update creator error:", error);
    return NextResponse.json(
      { error: "Failed to update creator profile." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    await prisma.creatorProfile.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete creator error:", error);
    return NextResponse.json(
      { error: "Failed to delete creator profile." },
      { status: 500 }
    );
  }
}
