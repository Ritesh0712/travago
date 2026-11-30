import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const destination = String(body.destination ?? "Goa").trim();
    const state = String(body.state ?? "Goa").trim();
    const description = String(body.description ?? "").trim();
    const categoryRequired = String(body.categoryRequired ?? "Travel Photographer").trim();
    const budget = Number(body.budget) || 25000;
    const deliverables = String(body.deliverables ?? "2 Cinematic 4K Reels + 15 High-Res Photos").trim();
    const deadline = String(body.deadline ?? new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0]);
    const creatorsRequired = Number(body.creatorsRequired) || 1;
    const status = String(body.status ?? "Open").trim();
    const isSponsoredTrip = Boolean(body.isSponsoredTrip);
    const isBarter = Boolean(body.isBarter);
    const accommodationDetails = body.accommodationDetails ? String(body.accommodationDetails).trim() : null;
    const mealsIncluded = body.mealsIncluded !== undefined ? Boolean(body.mealsIncluded) : true;
    const travelCovered = body.travelCovered !== undefined ? Boolean(body.travelCovered) : true;

    if (!title || !description) {
      return NextResponse.json(
        { error: "Campaign title and description are required." },
        { status: 400 }
      );
    }

    // Assign to provided businessId or fallback to the first business profile in db
    let businessId = body.businessId ? String(body.businessId).trim() : "";
    if (!businessId) {
      const firstBiz = await prisma.businessProfile.findFirst();
      if (firstBiz) {
        businessId = firstBiz.id;
      } else {
        // Create an official Travago Campaigns business profile
        const officialUser = await prisma.user.findFirst({ where: { role: "admin" } });
        const biz = await prisma.businessProfile.create({
          data: {
            userId: officialUser!.id,
            companyName: "Travago Tourism Campaigns",
            brandType: "Tourism Board",
            city: "Mumbai",
            state: "Maharashtra",
            description: "Official Travago India Brand & Destination Tourism Campaigns.",
            isVerified: true,
          },
        });
        businessId = biz.id;
      }
    }

    const campaign = await prisma.campaign.create({
      data: {
        businessId,
        title,
        destination,
        state,
        description,
        categoryRequired,
        budget,
        travelStartDate: body.travelStartDate ? String(body.travelStartDate) : null,
        travelEndDate: body.travelEndDate ? String(body.travelEndDate) : null,
        deliverables,
        creatorsRequired,
        deadline,
        status,
        isSponsoredTrip,
        isBarter,
        accommodationDetails,
        mealsIncluded,
        travelCovered,
      },
      include: {
        business: { select: { id: true, companyName: true, brandType: true, city: true, isVerified: true } },
      },
    });

    return NextResponse.json({ campaign });
  } catch (error) {
    console.error("Admin create campaign error:", error);
    return NextResponse.json(
      { error: "Failed to create campaign." },
      { status: 500 }
    );
  }
}
