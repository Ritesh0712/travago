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
    const cleanStr = (val: unknown) =>
      typeof val === "string" ? val.trim() : undefined;

    const name = cleanStr(body.name);
    const profilePhoto = cleanStr(body.profilePhoto);
    const rawPhone = cleanStr(body.phone);
    const city = cleanStr(body.city);
    const state = cleanStr(body.state);
    const address = cleanStr(body.address);
    const bio = cleanStr(body.bio);
    const languages = cleanStr(body.languages);
    const gender = cleanStr(body.gender);
    const dateOfBirth = cleanStr(body.dateOfBirth);
    const emergencyContact = cleanStr(body.emergencyContact);
    const instagramHandle = cleanStr(body.instagramHandle)?.replace(/^@/, "");
    const website = cleanStr(body.website);
    const payoutDetails = cleanStr(body.payoutDetails);

    let normalizedPhone: string | undefined;
    if (rawPhone !== undefined) {
      const digits = rawPhone.replace(/\D/g, "");
      if (digits.length > 0 && digits.length < 10) {
        return NextResponse.json(
          { error: "Please enter a valid 10-digit mobile number." },
          { status: 400 }
        );
      }
      if (digits.length >= 10) {
        normalizedPhone = digits.slice(-10);
        const collision = await prisma.user.findFirst({
          where: {
            id: { not: auth.user.id },
            OR: [{ phone: normalizedPhone }, { phone: `+91${normalizedPhone}` }],
          },
          select: { id: true },
        });
        if (collision) {
          return NextResponse.json(
            { error: "This mobile number is already registered with another account." },
            { status: 409 }
          );
        }
      }
    }

    const updated = await prisma.user.update({
      where: { id: auth.user.id },
      data: {
        ...(name ? { name } : {}),
        ...(normalizedPhone ? { phone: normalizedPhone } : {}),
        ...(profilePhoto ? { profilePhoto } : {}),
        ...(city !== undefined ? { city: city || null } : {}),
        ...(state !== undefined ? { state: state || null } : {}),
        ...(address !== undefined ? { address: address || null } : {}),
        ...(bio !== undefined ? { bio: bio || null } : {}),
        ...(languages !== undefined ? { languages: languages || null } : {}),
        ...(gender !== undefined ? { gender: gender || null } : {}),
        ...(dateOfBirth !== undefined ? { dateOfBirth: dateOfBirth || null } : {}),
        ...(emergencyContact !== undefined ? { emergencyContact: emergencyContact || null } : {}),
        ...(instagramHandle !== undefined ? { instagramHandle: instagramHandle || null } : {}),
        ...(website !== undefined ? { website: website || null } : {}),
        ...(payoutDetails !== undefined ? { payoutDetails: payoutDetails || null } : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        profilePhoto: true,
        role: true,
        city: true,
        state: true,
        address: true,
        bio: true,
        languages: true,
        gender: true,
        dateOfBirth: true,
        emergencyContact: true,
        instagramHandle: true,
        website: true,
        payoutDetails: true,
        isVerified: true,
        verificationDocType: true,
        verificationDocNumber: true,
        creatorProfile: { select: { id: true, slug: true } },
        businessProfile: { select: { id: true } },
      },
    });

    if (updated.creatorProfile?.id) {
      await prisma.creatorProfile.update({
        where: { id: updated.creatorProfile.id },
        data: {
          ...(city ? { city } : {}),
          ...(state ? { state } : {}),
          ...(bio ? { bio } : {}),
          ...(languages ? { languages } : {}),
          ...(instagramHandle !== undefined ? { instagramHandle: instagramHandle || null } : {}),
          ...(website !== undefined ? { portfolioWebsite: website || null } : {}),
          ...(profilePhoto ? { profileImage: profilePhoto } : {}),
        },
      });
    }

    if (updated.businessProfile?.id) {
      await prisma.businessProfile.update({
        where: { id: updated.businessProfile.id },
        data: {
          ...(city ? { city } : {}),
          ...(state ? { state } : {}),
          ...(bio ? { description: bio } : {}),
          ...(website !== undefined ? { website: website || null } : {}),
          ...(profilePhoto ? { logo: profilePhoto } : {}),
        },
      });
    }

    return NextResponse.json({
      user: {
        id: updated.id,
        name: updated.name,
        email: updated.email,
        phone: updated.phone ?? null,
        profilePhoto: updated.profilePhoto,
        role: updated.role,
        city: updated.city ?? null,
        state: updated.state ?? null,
        address: updated.address ?? null,
        bio: updated.bio ?? null,
        languages: updated.languages ?? null,
        gender: updated.gender ?? null,
        dateOfBirth: updated.dateOfBirth ?? null,
        emergencyContact: updated.emergencyContact ?? null,
        instagramHandle: updated.instagramHandle ?? null,
        website: updated.website ?? null,
        payoutDetails: updated.payoutDetails ?? null,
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
