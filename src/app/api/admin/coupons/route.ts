import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ ok: true, coupons });
  } catch (error) {
    console.error("GET /api/admin/coupons error:", error);
    return NextResponse.json({ error: "Failed to fetch coupons." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const code = String(body.code ?? "").trim().toUpperCase();
    const discountType = body.discountType === "fixed" ? "fixed" : "percentage";
    const discountValue = Number(body.discountValue) || 0;
    const minOrderValue = Number(body.minOrderValue) || 0;
    const maxDiscount = body.maxDiscount ? Number(body.maxDiscount) : null;
    const expiryDate = body.expiryDate ? String(body.expiryDate).trim() : null;
    const usageLimit = Number(body.usageLimit) || 100;
    const isActive = body.isActive !== undefined ? Boolean(body.isActive) : true;

    if (!code) {
      return NextResponse.json({ error: "Coupon code is required." }, { status: 400 });
    }
    if (discountValue <= 0) {
      return NextResponse.json({ error: "Discount value must be greater than 0." }, { status: 400 });
    }

    const existing = await prisma.coupon.findUnique({ where: { code } });
    if (existing) {
      return NextResponse.json({ error: `Coupon code '${code}' already exists.` }, { status: 400 });
    }

    const coupon = await prisma.coupon.create({
      data: {
        code,
        discountType,
        discountValue,
        minOrderValue,
        maxDiscount,
        expiryDate,
        usageLimit,
        isActive,
      },
    });

    return NextResponse.json({ ok: true, coupon });
  } catch (error) {
    console.error("POST /api/admin/coupons error:", error);
    return NextResponse.json({ error: "Failed to create coupon." }, { status: 500 });
  }
}
