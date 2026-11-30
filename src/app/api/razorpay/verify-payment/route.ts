import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { verifyRazorpaySignature } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const {
      orderId,
      razorpayPaymentId,
      razorpaySignature,
      bookingType,
      bookingId,
    } = body;

    if (!orderId || !razorpayPaymentId || !razorpaySignature || !bookingType || !bookingId) {
      return NextResponse.json(
        { error: "orderId, razorpayPaymentId, razorpaySignature, bookingType and bookingId are required." },
        { status: 400 }
      );
    }

    const isValid = verifyRazorpaySignature(orderId, razorpayPaymentId, razorpaySignature);
    if (!isValid) {
      return NextResponse.json(
        { error: "Payment verification failed: invalid signature." },
        { status: 400 }
      );
    }

    if (bookingType === "trip") {
      const tripBooking = await prisma.tripBooking.findUnique({
        where: { id: bookingId },
      });

      if (!tripBooking) {
        return NextResponse.json({ error: "Trip booking not found." }, { status: 404 });
      }

      if (tripBooking.userId !== auth.user.id && auth.user.role !== "admin") {
        return NextResponse.json({ error: "Forbidden." }, { status: 403 });
      }

      const updated = await prisma.tripBooking.update({
        where: { id: tripBooking.id },
        data: {
          status: "Confirmed",
          paymentStatus: "Paid",
          paymentTxnRef: razorpayPaymentId,
          paymentMethod: "Razorpay Gateway",
        },
        include: {
          trip: {
            include: {
              planner: { select: { name: true, email: true, profilePhoto: true } },
            },
          },
        },
      });

      return NextResponse.json({
        success: true,
        booking: updated,
        transactionRef: razorpayPaymentId,
        message: "Trip package booked and paid successfully via Razorpay.",
      });
    } else if (bookingType === "marketplace") {
      const mpBooking = await prisma.marketplaceBooking.findUnique({
        where: { id: bookingId },
      });

      if (!mpBooking) {
        return NextResponse.json({ error: "Marketplace booking not found." }, { status: 404 });
      }

      if (mpBooking.clientUserId !== auth.user.id && auth.user.role !== "admin") {
        return NextResponse.json({ error: "Forbidden." }, { status: 403 });
      }

      const updated = await prisma.marketplaceBooking.update({
        where: { id: mpBooking.id },
        data: {
          status: "Confirmed",
          paymentStatus: "Paid",
          paymentTxnRef: razorpayPaymentId,
        },
      });

      return NextResponse.json({
        success: true,
        booking: updated,
        transactionRef: razorpayPaymentId,
        message: "Escrow payment locked successfully via Razorpay.",
      });
    } else {
      return NextResponse.json({ error: "Invalid bookingType." }, { status: 400 });
    }
  } catch (err: any) {
    console.error("Razorpay verify-payment route error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to verify Razorpay payment." },
      { status: 500 }
    );
  }
}
