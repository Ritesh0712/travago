import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { createRazorpayOrder, getRazorpayKeyId } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const { bookingType, bookingId, couponCode } = body;

    if (!bookingId || !bookingType) {
      return NextResponse.json(
        { error: "bookingType ('trip' or 'marketplace') and bookingId are required." },
        { status: 400 }
      );
    }

    let totalAmount = 0;
    let description = "";
    let receipt = "";

    if (bookingType === "trip") {
      const tripBooking = await prisma.tripBooking.findUnique({
        where: { id: bookingId },
        include: {
          trip: { select: { title: true } },
        },
      });

      if (!tripBooking) {
        return NextResponse.json({ error: "Trip booking not found." }, { status: 404 });
      }

      if (tripBooking.userId !== auth.user.id && auth.user.role !== "admin") {
        return NextResponse.json({ error: "Unauthorized access to this trip booking." }, { status: 403 });
      }

      if (tripBooking.paymentStatus === "Paid") {
        return NextResponse.json({ error: "Trip is already paid.", alreadyPaid: true }, { status: 400 });
      }

      totalAmount = tripBooking.totalAmount;
      description = `Travago Multi-Day Tour: ${tripBooking.trip.title}`;
      receipt = `rcpt_tp_${tripBooking.id.slice(-8)}`;
    } else if (bookingType === "marketplace") {
      const mpBooking = await prisma.marketplaceBooking.findUnique({
        where: { id: bookingId },
        include: {
          creator: {
            include: {
              user: { select: { name: true } },
            },
          },
          service: { select: { title: true } },
        },
      });

      if (!mpBooking) {
        return NextResponse.json({ error: "Marketplace booking not found." }, { status: 404 });
      }

      if (mpBooking.clientUserId !== auth.user.id && auth.user.role !== "admin") {
        return NextResponse.json({ error: "Unauthorized access to this creator hire." }, { status: 403 });
      }

      if (mpBooking.paymentStatus === "Paid") {
        return NextResponse.json({ error: "Marketplace booking is already paid.", alreadyPaid: true }, { status: 400 });
      }

      totalAmount = mpBooking.totalAmount;
      description = `Travago Escrow Hire: ${mpBooking.service?.title || "Creator Shoot"} with ${mpBooking.creator.user.name}`;
      receipt = `rcpt_mp_${mpBooking.id.slice(-8)}`;
    } else {
      return NextResponse.json({ error: "Invalid bookingType." }, { status: 400 });
    }

    if (totalAmount <= 0) {
      return NextResponse.json({ error: "Invalid booking amount." }, { status: 400 });
    }

    // Process optional discount coupon
    let discountAmount = 0;
    let appliedCouponCode: string | null = null;

    if (couponCode) {
      const cleanCode = String(couponCode).trim().toUpperCase();
      const coupon = await prisma.coupon.findUnique({ where: { code: cleanCode } });
      if (coupon && coupon.isActive) {
        const isValidLimit = coupon.usageLimit <= 0 || coupon.usedCount < coupon.usageLimit;
        const now = new Date().toISOString().slice(0, 10);
        const isNotExpired = !coupon.expiryDate || coupon.expiryDate >= now;
        const meetsMinOrder = !coupon.minOrderValue || totalAmount >= coupon.minOrderValue;

        if (isValidLimit && isNotExpired && meetsMinOrder) {
          if (coupon.discountType === "percentage") {
            discountAmount = Math.round((totalAmount * coupon.discountValue) / 100);
            if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
              discountAmount = coupon.maxDiscount;
            }
          } else {
            discountAmount = Math.min(totalAmount, coupon.discountValue);
          }
          appliedCouponCode = coupon.code;

          // Save coupon on booking
          if (bookingType === "trip") {
            await prisma.tripBooking.update({
              where: { id: bookingId },
              data: { couponCode: appliedCouponCode, discountAmount },
            });
          } else {
            await prisma.marketplaceBooking.update({
              where: { id: bookingId },
              data: { couponCode: appliedCouponCode, discountAmount },
            });
          }

          // Increment usage count
          await prisma.coupon.update({
            where: { id: coupon.id },
            data: { usedCount: { increment: 1 } },
          });
        }
      }
    }

    const finalPayableAmount = Math.max(1, totalAmount - discountAmount);

    const order = await createRazorpayOrder({
      amountInINR: finalPayableAmount,
      receipt,
      notes: {
        bookingId,
        bookingType,
        userEmail: auth.user.email,
        couponCode: appliedCouponCode || "NONE",
        discountAmount: String(discountAmount),
        description: description.slice(0, 30),
      },
    });

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: getRazorpayKeyId(),
        isSimulated: !!order.isSimulated,
      },
      user: {
        name: auth.user.name,
        email: auth.user.email,
        phone: "",
      },
      booking: {
        id: bookingId,
        bookingType,
        description,
        originalAmount: totalAmount,
        discountAmount,
        couponCode: appliedCouponCode,
        totalAmount: finalPayableAmount,
      },
    });
  } catch (err: any) {
    console.error("Razorpay create-order route error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to create Razorpay order." },
      { status: 500 }
    );
  }
}
