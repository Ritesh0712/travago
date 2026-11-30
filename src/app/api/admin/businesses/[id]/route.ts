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
    const business = await prisma.businessProfile.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        campaigns: true,
      },
    });

    if (!business) {
      return NextResponse.json({ error: "Business not found." }, { status: 404 });
    }

    return NextResponse.json({ business });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch business." },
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

    if (body.companyName !== undefined) data.companyName = String(body.companyName).trim();
    if (body.brandType !== undefined) data.brandType = String(body.brandType).trim();
    if (body.city !== undefined) data.city = String(body.city).trim();
    if (body.state !== undefined) data.state = String(body.state).trim();
    if (body.description !== undefined) data.description = String(body.description).trim();
    if (body.website !== undefined) data.website = body.website ? String(body.website).trim() : null;
    if (body.gstin !== undefined) data.gstin = body.gstin ? String(body.gstin).trim() : null;
    if (body.isVerified !== undefined) data.isVerified = Boolean(body.isVerified);

    const updated = await prisma.businessProfile.update({
      where: { id },
      data,
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    return NextResponse.json({ business: updated });
  } catch (error) {
    console.error("Admin update business error:", error);
    return NextResponse.json(
      { error: "Failed to update business." },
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
    await prisma.businessProfile.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete business error:", error);
    return NextResponse.json(
      { error: "Failed to delete business." },
      { status: 500 }
    );
  }
}
