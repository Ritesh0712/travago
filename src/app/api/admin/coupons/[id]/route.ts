import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await params;
    const body = await req.json();

    const dataToUpdate: any = {};
    if (body.isActive !== undefined) dataToUpdate.isActive = Boolean(body.isActive);
    if (body.discountValue !== undefined) dataToUpdate.discountValue = Number(body.discountValue);
    if (body.discountType !== undefined) dataToUpdate.discountType = body.discountType;
    if (body.minOrderValue !== undefined) dataToUpdate.minOrderValue = Number(body.minOrderValue);
    if (body.maxDiscount !== undefined) dataToUpdate.maxDiscount = body.maxDiscount ? Number(body.maxDiscount) : null;
    if (body.expiryDate !== undefined) dataToUpdate.expiryDate = body.expiryDate ? String(body.expiryDate) : null;
    if (body.usageLimit !== undefined) dataToUpdate.usageLimit = Number(body.usageLimit);

    const coupon = await prisma.coupon.update({
      where: { id },
      data: dataToUpdate,
    });

    return NextResponse.json({ ok: true, coupon });
  } catch (error) {
    console.error("PATCH /api/admin/coupons/[id] error:", error);
    return NextResponse.json({ error: "Failed to update coupon." }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await params;
    await prisma.coupon.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/coupons/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete coupon." }, { status: 500 });
  }
}
