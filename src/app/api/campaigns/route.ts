import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q")?.trim() || "";
    const category = searchParams.get("category")?.trim() || "";
    const destination = searchParams.get("destination")?.trim() || "";
    const sponsoredOnly = searchParams.get("sponsoredOnly") === "true";
    const status = searchParams.get("status") || "Open";

    const where: any = {};
    if (status && status !== "All") {
      where.status = status;
    }
    if (sponsoredOnly) {
      where.isSponsoredTrip = true;
    }
    if (category && category !== "All") {
      where.categoryRequired = { contains: category };
    }
    if (destination && destination !== "All") {
      where.OR = [
        { destination: { contains: destination } },
        { state: { contains: destination } },
      ];
    }
    if (q) {
      where.OR = [
        { title: { contains: q } },
        { description: { contains: q } },
        { destination: { contains: q } },
        { deliverables: { contains: q } },
      ];
    }

    const campaigns = await prisma.campaign.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        business: {
          select: {
            id: true,
            companyName: true,
            brandType: true,
            logo: true,
            city: true,
            state: true,
            isVerified: true,
          },
        },
        _count: {
          select: { applications: true },
        },
      },
    });

    return NextResponse.json({ campaigns });
  } catch (error) {
    console.error("GET /api/campaigns error:", error);
    return NextResponse.json(
      { error: "Failed to fetch campaigns." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    // Check if user has a business profile
    const business = await prisma.businessProfile.findUnique({
      where: { userId: auth.user.id },
    });

    if (!business) {
      return NextResponse.json(
        { error: "You must register as a Business or Brand to post campaigns." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const {
      title,
      destination,
      state,
      description,
      categoryRequired,
      budget,
      travelStartDate,
      travelEndDate,
      deliverables,
      creatorsRequired,
      deadline,
      isSponsoredTrip,
      isBarter,
      accommodationDetails,
      mealsIncluded,
      travelCovered,
    } = body;

    if (!title || !destination || !description || !categoryRequired || !deliverables || !deadline) {
      return NextResponse.json(
        { error: "Missing required campaign fields." },
        { status: 400 }
      );
    }

    const campaign = await prisma.campaign.create({
      data: {
        businessId: business.id,
        title,
        destination,
        state: state || "All India",
        description,
        categoryRequired,
        budget: parseFloat(budget) || 0,
        travelStartDate,
        travelEndDate,
        deliverables,
        creatorsRequired: parseInt(creatorsRequired) || 1,
        deadline,
        status: "Open",
        isSponsoredTrip: Boolean(isSponsoredTrip),
        isBarter: Boolean(isBarter),
        accommodationDetails,
        mealsIncluded: mealsIncluded !== false,
        travelCovered: Boolean(travelCovered),
      },
    });

    return NextResponse.json({ campaign }, { status: 201 });
  } catch (error) {
    console.error("POST /api/campaigns error:", error);
    return NextResponse.json(
      { error: "Failed to create campaign." },
      { status: 500 }
    );
  }
}
