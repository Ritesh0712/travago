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
    const campaign = await prisma.campaign.findUnique({
      where: { id },
      include: {
        business: true,
        applications: {
          include: {
            creator: {
              include: { user: { select: { name: true, email: true } } },
            },
          },
        },
      },
    });

    if (!campaign) {
      return NextResponse.json({ error: "Campaign not found." }, { status: 404 });
    }

    return NextResponse.json({ campaign });
  } catch (error) {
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
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    const body = await req.json();

    const data: Record<string, unknown> = {};

    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.destination !== undefined) data.destination = String(body.destination).trim();
    if (body.state !== undefined) data.state = String(body.state).trim();
    if (body.description !== undefined) data.description = String(body.description).trim();
    if (body.categoryRequired !== undefined) data.categoryRequired = String(body.categoryRequired).trim();
    if (body.budget !== undefined) data.budget = Number(body.budget) || 0;
    if (body.deliverables !== undefined) data.deliverables = String(body.deliverables).trim();
    if (body.deadline !== undefined) data.deadline = String(body.deadline).trim();
    if (body.status !== undefined) data.status = String(body.status).trim();
    if (body.creatorsRequired !== undefined) data.creatorsRequired = Number(body.creatorsRequired) || 1;
    if (body.isSponsoredTrip !== undefined) data.isSponsoredTrip = Boolean(body.isSponsoredTrip);
    if (body.isBarter !== undefined) data.isBarter = Boolean(body.isBarter);
    if (body.accommodationDetails !== undefined) data.accommodationDetails = body.accommodationDetails ? String(body.accommodationDetails).trim() : null;
    if (body.mealsIncluded !== undefined) data.mealsIncluded = Boolean(body.mealsIncluded);
    if (body.travelCovered !== undefined) data.travelCovered = Boolean(body.travelCovered);

    const updated = await prisma.campaign.update({
      where: { id },
      data,
      include: {
        business: { select: { id: true, companyName: true, brandType: true, city: true, isVerified: true } },
      },
    });

    return NextResponse.json({ campaign: updated });
  } catch (error) {
    console.error("Admin update campaign error:", error);
    return NextResponse.json(
      { error: "Failed to update campaign." },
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
    await prisma.campaign.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete campaign error:", error);
    return NextResponse.json(
      { error: "Failed to delete campaign." },
      { status: 500 }
    );
  }
}
