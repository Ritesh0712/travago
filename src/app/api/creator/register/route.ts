import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const {
      displayName,
      tagline,
      bio,
      primaryCategory,
      secondaryCategories,
      skills,
      city,
      state,
      languages,
      startingPrice,
      instagramHandle,
      instagramFollowers,
      youtubeHandle,
      youtubeSubscribers,
      portfolioWebsite,
      profileImage,
      coverImage,
      sampleServiceTitle,
      sampleServicePrice,
      sampleServiceDeliverables,
    } = body;

    if (!displayName || !bio || !primaryCategory || !city) {
      return NextResponse.json(
        { error: "Display Name, Bio, Category, and City are required." },
        { status: 400 }
      );
    }

    let baseSlug = displayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    let slug = baseSlug;
    let counter = 1;
    while (await prisma.creatorProfile.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    // Update user role to creator
    await prisma.user.update({
      where: { id: auth.user.id },
      data: { role: "creator" },
    });

    const creator = await prisma.creatorProfile.upsert({
      where: { userId: auth.user.id },
      update: {
        displayName,
        tagline: tagline || null,
        bio,
        primaryCategory,
        secondaryCategories: Array.isArray(secondaryCategories)
          ? JSON.stringify(secondaryCategories)
          : "[]",
        skills: Array.isArray(skills) ? JSON.stringify(skills) : "[]",
        city,
        state: state || "Rajasthan",
        languages: languages || "English, Hindi",
        startingPrice: parseFloat(startingPrice) || 5000,
        instagramHandle: instagramHandle || null,
        instagramFollowers: parseInt(instagramFollowers) || 0,
        youtubeHandle: youtubeHandle || null,
        youtubeSubscribers: parseInt(youtubeSubscribers) || 0,
        portfolioWebsite: portfolioWebsite || null,
        profileImage: profileImage || auth.user.profilePhoto,
        coverImage: coverImage || "/images/banner-default.jpg",
        status: "Approved",
      },
      create: {
        userId: auth.user.id,
        slug,
        displayName,
        tagline: tagline || null,
        bio,
        primaryCategory,
        secondaryCategories: Array.isArray(secondaryCategories)
          ? JSON.stringify(secondaryCategories)
          : "[]",
        skills: Array.isArray(skills) ? JSON.stringify(skills) : "[]",
        city,
        state: state || "Rajasthan",
        languages: languages || "English, Hindi",
        startingPrice: parseFloat(startingPrice) || 5000,
        instagramHandle: instagramHandle || null,
        instagramFollowers: parseInt(instagramFollowers) || 0,
        youtubeHandle: youtubeHandle || null,
        youtubeSubscribers: parseInt(youtubeSubscribers) || 0,
        portfolioWebsite: portfolioWebsite || null,
        profileImage: profileImage || auth.user.profilePhoto,
        coverImage: coverImage || "/images/banner-default.jpg",
        status: "Approved",
        isVerified: true,
      },
    });

    // If starter package provided, create it
    if (sampleServiceTitle && sampleServicePrice) {
      await prisma.creatorService.create({
        data: {
          creatorId: creator.id,
          title: sampleServiceTitle,
          description: sampleServiceDeliverables || "Starter creator service package",
          price: parseFloat(sampleServicePrice) || 5000,
          deliverables: sampleServiceDeliverables || "Edited high-res files & reel clips",
          deliveryDays: 3,
        },
      });
    }

    return NextResponse.json({ creator }, { status: 201 });
  } catch (error) {
    console.error("POST /api/creator/register error:", error);
    return NextResponse.json(
      { error: "Failed to register creator." },
      { status: 500 }
    );
  }
}
