import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { generateOrderId, signGatewayOrder } from "@/lib/gateway";

export async function GET() {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const [myTripBookings, plannerTripBookings] = await Promise.all([
      prisma.tripBooking.findMany({
        where: { userId: auth.user.id },
        include: {
          trip: {
            include: {
              planner: {
                select: { id: true, name: true, email: true, profilePhoto: true },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
      prisma.tripBooking.findMany({
        where: { trip: { plannerId: auth.user.id } },
        include: {
          user: {
            select: { id: true, name: true, email: true, profilePhoto: true },
          },
          trip: {
            select: {
              id: true,
              title: true,
              originCity: true,
              destination: true,
              durationDays: true,
              coverImage: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return NextResponse.json({
      myTripBookings,
      plannerTripBookings,
    });
  } catch (error) {
    console.error("GET /api/trip-bookings error:", error);
    return NextResponse.json(
      { error: "Failed to load trip bookings." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const tripId = String(body.tripId ?? "").trim();
    const startDate = String(body.startDate ?? "").trim();
    const guests = Math.max(1, Math.min(20, Number(body.guests) || 1));
    const travelerPhone = String(body.travelerPhone ?? "").trim();
    const notes = String(body.notes ?? "").trim();

    if (!tripId || !startDate) {
      return NextResponse.json(
        { error: "Trip ID and departure date are required." },
        { status: 400 }
      );
    }

    const trip = await prisma.tripPackage.findUnique({ where: { id: tripId } });
    if (!trip || trip.status !== "Approved") {
      return NextResponse.json(
        { error: "This trip package is not available for booking." },
        { status: 404 }
      );
    }

    if (guests > trip.maxGroupSize) {
      return NextResponse.json(
        { error: `Maximum group size for this trip is ${trip.maxGroupSize}.` },
        { status: 400 }
      );
    }

    const totalAmount = trip.price * guests;

    const booking = await prisma.tripBooking.create({
      data: {
        tripId: trip.id,
        userId: auth.user.id,
        startDate,
        guests,
        totalAmount,
        status: "Pending",
        paymentStatus: "Unpaid",
        travelerPhone: travelerPhone || null,
        notes: notes || null,
      },
      include: {
        trip: {
          include: {
            planner: { select: { name: true, profilePhoto: true } },
          },
        },
      },
    });

    const orderId = generateOrderId(booking.id);
    const signature = signGatewayOrder(orderId, booking.id, booking.totalAmount);

    return NextResponse.json(
      {
        booking,
        orderId,
        signature,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/trip-bookings error:", error);
    return NextResponse.json(
      { error: "Failed to create trip booking." },
      { status: 500 }
    );
  }
}
