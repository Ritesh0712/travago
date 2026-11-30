import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await params;
    const booking = await prisma.tripBooking.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true, email: true } },
        trip: {
          include: {
            planner: {
              select: { id: true, name: true, email: true, profilePhoto: true },
            },
          },
        },
      },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Trip booking not found." },
        { status: 404 }
      );
    }

    const canView =
      booking.userId === auth.user.id ||
      booking.trip.plannerId === auth.user.id ||
      auth.user.role === "admin";

    if (!canView) {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("GET /api/trip-bookings/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to load trip booking." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await params;
    const existing = await prisma.tripBooking.findUnique({
      where: { id },
      include: { trip: { select: { plannerId: true } } },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Trip booking not found." },
        { status: 404 }
      );
    }

    const canManage =
      existing.userId === auth.user.id ||
      existing.trip.plannerId === auth.user.id ||
      auth.user.role === "admin";

    if (!canManage) {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    const body = await req.json();
    const status = String(body.status ?? "").trim();
    if (!["Pending", "Confirmed", "Completed"].includes(status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const updated = await prisma.tripBooking.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ booking: updated });
  } catch (error) {
    console.error("PATCH /api/trip-bookings/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update trip booking." },
      { status: 500 }
    );
  }
}
