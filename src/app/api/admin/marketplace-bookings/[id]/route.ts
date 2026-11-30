import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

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

    if (body.status !== undefined) data.status = String(body.status).trim();
    if (body.paymentStatus !== undefined) data.paymentStatus = String(body.paymentStatus).trim();
    if (body.deliverablesUrl !== undefined) data.deliverablesUrl = body.deliverablesUrl ? String(body.deliverablesUrl).trim() : null;
    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.location !== undefined) data.location = String(body.location).trim();

    if (body.totalAmount !== undefined) {
      const amt = Number(body.totalAmount) || 0;
      data.totalAmount = amt;
      data.platformFee = Math.round(amt * 0.1);
      data.creatorEarnings = amt - Math.round(amt * 0.1);
    }

    const updated = await prisma.marketplaceBooking.update({
      where: { id },
      data,
      include: {
        creator: { select: { displayName: true, primaryCategory: true, user: { select: { name: true, email: true } } } },
        client: { select: { name: true, email: true, phone: true } },
      },
    });

    return NextResponse.json({ booking: updated });
  } catch (error) {
    console.error("Admin update marketplace booking error:", error);
    return NextResponse.json(
      { error: "Failed to update marketplace booking." },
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
    await prisma.marketplaceBooking.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete marketplace booking error:", error);
    return NextResponse.json(
      { error: "Failed to delete marketplace booking." },
      { status: 500 }
    );
  }
}
