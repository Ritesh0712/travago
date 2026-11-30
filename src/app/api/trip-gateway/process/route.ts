import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import {
  generateOrderId,
  generateTransactionRef,
  PaymentMethodType,
  validatePaymentInput,
  verifyGatewayOrderSignature,
} from "@/lib/gateway";

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const bookingId = String(body.bookingId ?? "").trim();
    const method = String(body.method ?? "").trim() as PaymentMethodType;
    const orderId =
      typeof body.orderId === "string" && body.orderId.trim()
        ? body.orderId.trim()
        : generateOrderId(bookingId);
    const incomingSig =
      typeof body.signature === "string" ? body.signature.trim() : "";

    if (!bookingId || !method) {
      return NextResponse.json(
        { error: "Trip booking ID and payment method are required." },
        { status: 400 }
      );
    }

    const booking = await prisma.tripBooking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Trip booking not found." },
        { status: 404 }
      );
    }

    if (booking.userId !== auth.user.id && auth.user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    if (booking.paymentStatus === "Paid") {
      const refreshed = await prisma.tripBooking.findUnique({
        where: { id: bookingId },
        include: {
          trip: {
            include: {
              planner: { select: { name: true, email: true, profilePhoto: true } },
            },
          },
        },
      });
      return NextResponse.json({ booking: refreshed, alreadyPaid: true });
    }

    if (
      incomingSig &&
      !verifyGatewayOrderSignature(
        orderId,
        booking.id,
        booking.totalAmount,
        incomingSig
      )
    ) {
      return NextResponse.json(
        { error: "Payment order signature mismatch." },
        { status: 400 }
      );
    }

    const validation = validatePaymentInput(method, body);
    if (!validation.valid || !validation.payerDetail) {
      return NextResponse.json(
        { error: validation.error || "Invalid payment details." },
        { status: 400 }
      );
    }

    const transactionRef = generateTransactionRef();

    const updated = await prisma.tripBooking.update({
      where: { id: booking.id },
      data: {
        status: "Confirmed",
        paymentStatus: "Paid",
        paymentTxnRef: transactionRef,
        paymentMethod: `${method} (${validation.payerDetail})`,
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
      booking: updated,
      transaction: {
        orderId,
        transactionRef,
        amount: booking.totalAmount,
        currency: "INR",
        method,
        payerDetail: validation.payerDetail,
        status: "Success",
      },
    });
  } catch (error) {
    console.error("POST /api/trip-gateway/process error:", error);
    return NextResponse.json(
      { error: "Travago Pay could not complete the trip payment." },
      { status: 500 }
    );
  }
}
