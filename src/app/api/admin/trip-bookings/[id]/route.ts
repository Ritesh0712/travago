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
    if (body.paymentStatus !== undefined)
      data.paymentStatus = String(body.paymentStatus).trim();

    const updated = await prisma.tripBooking.update({
      where: { id },
      data,
      include: {
        trip: {
          select: {
            id: true,
            title: true,
            originCity: true,
            destination: true,
            state: true,
            price: true,
            durationDays: true,
          },
        },
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    return NextResponse.json({ booking: updated });
  } catch (error) {
    console.error("Admin update trip booking error:", error);
    return NextResponse.json(
      { error: "Failed to update trip booking." },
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
    await prisma.tripBooking.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete trip booking error:", error);
    return NextResponse.json(
      { error: "Failed to delete trip booking." },
      { status: 500 }
    );
  }
}
