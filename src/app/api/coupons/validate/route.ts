import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const code = String(body.code ?? "").trim().toUpperCase();
    const amount = Number(body.amount ?? 0);

    if (!code) {
      return NextResponse.json({ error: "Please enter a promo code." }, { status: 400 });
    }

    if (amount <= 0) {
      return NextResponse.json({ error: "Invalid booking amount." }, { status: 400 });
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code },
    });

    if (!coupon || !coupon.isActive) {
      return NextResponse.json({ error: "Invalid or inactive promo code." }, { status: 404 });
    }

    if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
      return NextResponse.json({ error: "This promo code has reached its maximum usage limit." }, { status: 400 });
    }

    if (coupon.expiryDate) {
      const now = new Date().toISOString().slice(0, 10);
      if (coupon.expiryDate < now) {
        return NextResponse.json({ error: "This promo code has expired." }, { status: 400 });
      }
    }

    if (coupon.minOrderValue > 0 && amount < coupon.minOrderValue) {
      return NextResponse.json(
        { error: `Minimum booking value of ₹${coupon.minOrderValue.toLocaleString("en-IN")} required for this coupon.` },
        { status: 400 }
      );
    }

    let discount = 0;
    if (coupon.discountType === "percentage") {
      discount = Math.round((amount * coupon.discountValue) / 100);
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount;
      }
    } else {
      discount = Math.min(amount, coupon.discountValue);
    }

    const finalAmount = Math.max(0, amount - discount);

    return NextResponse.json({
      success: true,
      coupon: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discount,
        finalAmount,
        message: `₹${discount.toLocaleString("en-IN")} discount applied with code ${coupon.code}!`,
      },
    });
  } catch (error: any) {
    console.error("Coupon validation error:", error);
    return NextResponse.json({ error: "Failed to validate promo code." }, { status: 500 });
  }
}
