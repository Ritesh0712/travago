import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;

    const booking = await prisma.marketplaceBooking.findUnique({
      where: { id },
      include: {
        creator: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                profilePhoto: true,
              },
            },
          },
        },
        client: {
          select: {
            id: true,
            name: true,
            email: true,
            profilePhoto: true,
          },
        },
        service: true,
        review: true,
      },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    // Must be client, creator, or admin
    const isClient = booking.clientUserId === auth.user.id;
    const isCreator = booking.creator.userId === auth.user.id;
    const isAdmin = auth.user.role === "admin";

    if (!isClient && !isCreator && !isAdmin) {
      return NextResponse.json(
        { error: "Unauthorized access to this booking." },
        { status: 403 }
      );
    }

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("GET /api/marketplace/bookings/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch booking." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const { status, paymentStatus, deliverablesUrl, paymentTxnRef } = body;

    const existing = await prisma.marketplaceBooking.findUnique({
      where: { id },
      include: { creator: true },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Booking not found." },
        { status: 404 }
      );
    }

    const isClient = existing.clientUserId === auth.user.id;
    const isCreator = existing.creator.userId === auth.user.id;
    const isAdmin = auth.user.role === "admin";

    if (!isClient && !isCreator && !isAdmin) {
      return NextResponse.json(
        { error: "Unauthorized to update this booking." },
        { status: 403 }
      );
    }

    const updateData: any = {};
    if (status) updateData.status = status;
    if (paymentStatus && paymentStatus !== "Paid" && !isAdmin) {
      updateData.paymentStatus = paymentStatus;
    } else if (paymentStatus && isAdmin) {
      updateData.paymentStatus = paymentStatus;
    }
    if (deliverablesUrl) updateData.deliverablesUrl = deliverablesUrl;
    if (paymentTxnRef && isAdmin) updateData.paymentTxnRef = paymentTxnRef;

    const updated = await prisma.marketplaceBooking.update({
      where: { id },
      data: updateData,
      include: {
        creator: true,
        client: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    return NextResponse.json({ booking: updated });
  } catch (error) {
    console.error("PATCH /api/marketplace/bookings/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update booking status." },
      { status: 500 }
    );
  }
}
