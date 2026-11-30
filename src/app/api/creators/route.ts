import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const state = searchParams.get("state")?.trim() || "";
    const city = searchParams.get("city")?.trim() || "";
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "recommended";

    const where: any = {
      status: "Approved",
    };

    if (category && category !== "All") {
      where.OR = [
        { primaryCategory: { contains: category } },
        { secondaryCategories: { contains: category } },
      ];
    }

    if (state && state !== "All") {
      where.state = { contains: state };
    }

    if (city && city !== "All") {
      where.city = { contains: city };
    }

    if (minPrice || maxPrice) {
      where.startingPrice = {};
      if (minPrice) where.startingPrice.gte = parseFloat(minPrice);
      if (maxPrice) where.startingPrice.lte = parseFloat(maxPrice);
    }

    if (q) {
      where.OR = [
        { displayName: { contains: q } },
        { bio: { contains: q } },
        { tagline: { contains: q } },
        { city: { contains: q } },
        { state: { contains: q } },
        { primaryCategory: { contains: q } },
        { skills: { contains: q } },
      ];
    }

    let orderBy: any = {};
    if (sort === "rating-desc") {
      orderBy = { ratings: "desc" };
    } else if (sort === "followers-desc") {
      orderBy = { instagramFollowers: "desc" };
    } else if (sort === "price-asc") {
      orderBy = { startingPrice: "asc" };
    } else if (sort === "price-desc") {
      orderBy = { startingPrice: "desc" };
    } else {
      // Recommended: featured first, then ratings, then reviewCount
      orderBy = [{ featured: "desc" }, { ratings: "desc" }, { reviewCount: "desc" }];
    }

    const creators = await prisma.creatorProfile.findMany({
      where,
      orderBy,
      include: {
        services: {
          where: { isActive: true },
          take: 2,
        },
        portfolios: {
          take: 3,
        },
      },
    });

    return NextResponse.json({ creators });
  } catch (error) {
    console.error("GET /api/creators error:", error);
    return NextResponse.json(
      { error: "Failed to fetch creators." },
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
    } = body;

    if (!displayName || !bio || !primaryCategory || !city) {
      return NextResponse.json(
        { error: "Please provide displayName, bio, primaryCategory, and city." },
        { status: 400 }
      );
    }

    // Auto-generate slug from displayName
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
        tagline,
        bio,
        primaryCategory,
        secondaryCategories: Array.isArray(secondaryCategories)
          ? JSON.stringify(secondaryCategories)
          : secondaryCategories || "[]",
        skills: Array.isArray(skills) ? JSON.stringify(skills) : skills || "[]",
        city,
        state: state || "Rajasthan",
        languages: languages || "English, Hindi",
        startingPrice: parseFloat(startingPrice) || 5000,
        instagramHandle,
        instagramFollowers: parseInt(instagramFollowers) || 0,
        youtubeHandle,
        youtubeSubscribers: parseInt(youtubeSubscribers) || 0,
        portfolioWebsite,
        profileImage: profileImage || auth.user.profilePhoto,
        coverImage: coverImage || "/images/banner-default.jpg",
      },
      create: {
        userId: auth.user.id,
        slug,
        displayName,
        tagline,
        bio,
        primaryCategory,
        secondaryCategories: Array.isArray(secondaryCategories)
          ? JSON.stringify(secondaryCategories)
          : secondaryCategories || "[]",
        skills: Array.isArray(skills) ? JSON.stringify(skills) : skills || "[]",
        city,
        state: state || "Rajasthan",
        languages: languages || "English, Hindi",
        startingPrice: parseFloat(startingPrice) || 5000,
        instagramHandle,
        instagramFollowers: parseInt(instagramFollowers) || 0,
        youtubeHandle,
        youtubeSubscribers: parseInt(youtubeSubscribers) || 0,
        portfolioWebsite,
        profileImage: profileImage || auth.user.profilePhoto,
        coverImage: coverImage || "/images/banner-default.jpg",
        status: "Approved",
      },
    });

    return NextResponse.json({ creator });
  } catch (error) {
    console.error("POST /api/creators error:", error);
    return NextResponse.json(
      { error: "Failed to create or update creator profile." },
      { status: 500 }
    );
  }
}
