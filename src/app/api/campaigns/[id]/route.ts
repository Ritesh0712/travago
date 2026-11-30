import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const user = await getSessionUser();

    const campaign = await prisma.campaign.findUnique({
      where: { id },
      include: {
        business: {
          select: {
            id: true,
            userId: true,
            companyName: true,
            brandType: true,
            website: true,
            logo: true,
            coverImage: true,
            description: true,
            city: true,
            state: true,
            isVerified: true,
          },
        },
        applications: {
          include: {
            creator: {
              select: {
                id: true,
                slug: true,
                displayName: true,
                primaryCategory: true,
                profileImage: true,
                instagramHandle: true,
                instagramFollowers: true,
                ratings: true,
                isVerified: true,
              },
            },
          },
        },
      },
    });

    if (!campaign) {
      return NextResponse.json(
        { error: "Campaign not found." },
        { status: 404 }
      );
    }

    // Only business owner or admin can see all full application pitches
    const isOwner = user?.id === campaign.business.userId || user?.role === "admin";
    const myApplication = user?.creatorProfileId
      ? campaign.applications.find((a) => a.creatorId === user.creatorProfileId)
      : null;

    return NextResponse.json({
      campaign: {
        ...campaign,
        applications: isOwner ? campaign.applications : undefined,
        applicationCount: campaign.applications.length,
        hasApplied: Boolean(myApplication),
        myApplication,
      },
    });
  } catch (error) {
    console.error("GET /api/campaigns/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch campaign." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id: campaignId } = await context.params;
    const body = await req.json();
    const { applicationId, status: newStatus, campaignStatus } = body;

    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
      include: { business: true },
    });

    if (!campaign) {
      return NextResponse.json({ error: "Campaign not found" }, { status: 404 });
    }

    if (campaign.business.userId !== user.id && user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Update overall campaign status if provided
    if (campaignStatus) {
      const updated = await prisma.campaign.update({
        where: { id: campaignId },
        data: { status: campaignStatus },
      });
      return NextResponse.json({ campaign: updated });
    }

    // Update application status if provided
    if (applicationId && newStatus) {
      const updatedApp = await prisma.campaignApplication.update({
        where: { id: applicationId },
        data: { status: newStatus },
        include: { creator: true },
      });

      // If accepted, optionally create a marketplace booking automatically
      if (newStatus === "Accepted") {
        const total = updatedApp.proposedPrice || campaign.budget || 10000;
        const platformFee = Math.round(total * 0.1);
        const creatorEarnings = total - platformFee;

        await prisma.marketplaceBooking.create({
          data: {
            creatorId: updatedApp.creatorId,
            clientUserId: user.id,
            bookingType: "Campaign",
            campaignId: campaign.id,
            title: `Campaign Hire: ${campaign.title}`,
            location: campaign.destination,
            startDate: campaign.travelStartDate || "Upcoming",
            requirements: campaign.deliverables,
            totalAmount: total,
            platformFee,
            creatorEarnings,
            status: "Accepted",
            paymentStatus: "Unpaid",
          },
        });
      }

      return NextResponse.json({ application: updatedApp });
    }

    return NextResponse.json({ error: "No action specified" }, { status: 400 });
  } catch (error) {
    console.error("PATCH /api/campaigns/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update campaign/application." },
      { status: 500 }
    );
  }
}
