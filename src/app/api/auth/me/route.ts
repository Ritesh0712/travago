import { NextRequest, NextResponse } from "next/server";
import { getSessionUser, requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ user: null });
  }

  let creatorProfile = null;
  if (user.creatorProfileId) {
    creatorProfile = await prisma.creatorProfile.findUnique({
      where: { id: user.creatorProfileId },
      include: { services: true, portfolios: true },
    });
  }

  let businessProfile = null;
  if (user.businessProfileId) {
    businessProfile = await prisma.businessProfile.findUnique({
      where: { id: user.businessProfileId },
    });
  }

  return NextResponse.json({ user, creatorProfile, businessProfile });
}

export async function PATCH(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const name =
      typeof body.name === "string" && body.name.trim()
        ? body.name.trim()
        : undefined;
    const profilePhoto =
      typeof body.profilePhoto === "string" && body.profilePhoto.trim()
        ? body.profilePhoto.trim()
        : undefined;

    const phone =
      typeof body.phone === "string" && body.phone.trim()
        ? body.phone.trim()
        : undefined;

    const updated = await prisma.user.update({
      where: { id: auth.user.id },
      data: {
        ...(name ? { name } : {}),
        ...(phone ? { phone } : {}),
        ...(profilePhoto ? { profilePhoto } : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        profilePhoto: true,
        role: true,
        isVerified: true,
        verificationDocType: true,
        verificationDocNumber: true,
        creatorProfile: { select: { id: true, slug: true } },
        businessProfile: { select: { id: true } },
      },
    });

    return NextResponse.json({
      user: {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        phone: updated.phone ?? null,
        profilePhoto: updated.profilePhoto,
        role: updated.role,
        isVerified: updated.isVerified,
        verificationDocType: updated.verificationDocType ?? null,
        verificationDocNumber: updated.verificationDocNumber ?? null,
        creatorProfileId: updated.creatorProfile?.id ?? null,
        creatorSlug: updated.creatorProfile?.slug ?? null,
        businessProfileId: updated.businessProfile?.id ?? null,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
