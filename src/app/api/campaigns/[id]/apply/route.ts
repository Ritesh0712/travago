import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id: campaignId } = await context.params;

    // Check if user is a creator
    const creator = await prisma.creatorProfile.findUnique({
      where: { userId: auth.user.id },
    });

    if (!creator) {
      return NextResponse.json(
        { error: "You must create a Travel Creator profile to apply for campaigns." },
        { status: 403 }
      );
    }

    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
    });

    if (!campaign) {
      return NextResponse.json(
        { error: "Campaign not found." },
        { status: 404 }
      );
    }

    if (campaign.status !== "Open") {
      return NextResponse.json(
        { error: "This campaign is no longer accepting applications." },
        { status: 400 }
      );
    }

    const body = await req.json();
    const { proposedPrice, pitchMessage, portfolioLinks } = body;

    if (!pitchMessage || pitchMessage.trim().length < 20) {
      return NextResponse.json(
        { error: "Please provide a detailed pitch message (at least 20 characters)." },
        { status: 400 }
      );
    }

    const application = await prisma.campaignApplication.upsert({
      where: {
        campaignId_creatorId: {
          campaignId,
          creatorId: creator.id,
        },
      },
      update: {
        proposedPrice: parseFloat(proposedPrice) || campaign.budget,
        pitchMessage,
        portfolioLinks: portfolioLinks || creator.portfolioWebsite,
        status: "Pending",
      },
      create: {
        campaignId,
        creatorId: creator.id,
        proposedPrice: parseFloat(proposedPrice) || campaign.budget,
        pitchMessage,
        portfolioLinks: portfolioLinks || creator.portfolioWebsite,
        status: "Pending",
      },
    });

    return NextResponse.json({ application }, { status: 201 });
  } catch (error) {
    console.error("POST /api/campaigns/[id]/apply error:", error);
    return NextResponse.json(
      { error: "Failed to submit proposal application." },
      { status: 500 }
    );
  }
}
