import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, hashPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const displayName = String(body.displayName || body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const primaryCategory = String(body.primaryCategory || "Travel Photographer").trim();
    const city = String(body.city || "Mumbai").trim();
    const state = String(body.state || "Maharashtra").trim();
    const startingPrice = Number(body.startingPrice) || 5000;
    const bio = String(body.bio || "").trim();
    const instagramHandle = body.instagramHandle ? String(body.instagramHandle).trim() : null;
    const instagramFollowers = Number(body.instagramFollowers) || 0;
    const isVerified = Boolean(body.isVerified);
    const featured = Boolean(body.featured);
    const profileImage = String(body.profileImage || "/images/avatar-default.svg");

    if (!displayName) {
      return NextResponse.json(
        { error: "Creator display name is required." },
        { status: 400 }
      );
    }

    // Generate unique slug
    const baseSlug = displayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    let slug = baseSlug || "creator";
    let counter = 1;
    while (await prisma.creatorProfile.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    // Find or create associated user
    let user;
    if (email) {
      user = await prisma.user.findUnique({ where: { email } });
    }

    if (!user) {
      const generatedEmail = email || `${slug}-${Date.now().toString().slice(-4)}@travago.in`;
      const pwd = await hashPassword("creator123");
      user = await prisma.user.create({
        data: {
          name: displayName,
          email: generatedEmail,
          role: "creator",
          passwordHash: pwd,
          profilePhoto: profileImage,
        },
      });
    } else {
      // Ensure role is updated to creator
      await prisma.user.update({
        where: { id: user.id },
        data: { role: "creator" },
      });
    }

    const creator = await prisma.creatorProfile.create({
      data: {
        userId: user.id,
        slug,
        displayName,
        primaryCategory,
        secondaryCategories: JSON.stringify(body.secondaryCategories || [primaryCategory]),
        skills: JSON.stringify(body.skills || ["Photography", "Editing", "Reels"]),
        city,
        state,
        languages: String(body.languages || "Hindi, English"),
        startingPrice,
        bio: bio || `Professional ${primaryCategory} based in ${city}, ${state}. Available for commercial tourism shoots and brand campaigns.`,
        tagline: body.tagline ? String(body.tagline) : `Visual storyteller based in ${city}`,
        profileImage,
        coverImage: String(body.coverImage || "/images/banner-default.jpg"),
        instagramHandle,
        instagramFollowers,
        isVerified,
        featured,
        status: String(body.status || "Approved"),
      },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    return NextResponse.json({ creator });
  } catch (error: any) {
    console.error("Admin create creator error:", error);
    return NextResponse.json(
      { error: "Failed to create creator profile." },
      { status: 500 }
    );
  }
}
