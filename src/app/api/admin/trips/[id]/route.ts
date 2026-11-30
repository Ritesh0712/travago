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

    const data: Record<string, unknown> = {};

    if (body.status !== undefined) {
      const status = String(body.status).trim();
      if (["Pending Review", "Approved", "Rejected"].includes(status)) {
        data.status = status;
      }
    }

    if (body.adminNote !== undefined) {
      data.adminNote = typeof body.adminNote === "string" ? body.adminNote.trim() || null : null;
    }

    if (body.title !== undefined) data.title = String(body.title).trim();
    if (body.destination !== undefined) data.destination = String(body.destination).trim();
    if (body.state !== undefined) data.state = String(body.state).trim();
    if (body.originCity !== undefined) data.originCity = String(body.originCity).trim();
    if (body.price !== undefined) data.price = Number(body.price) || 0;
    if (body.durationDays !== undefined) data.durationDays = Number(body.durationDays) || 1;
    if (body.summary !== undefined) data.summary = String(body.summary).trim();
    if (body.coverImage !== undefined) data.coverImage = String(body.coverImage).trim();
    if (body.inclusions !== undefined) data.inclusions = String(body.inclusions).trim();
    if (body.exclusions !== undefined) data.exclusions = String(body.exclusions).trim();

    const updated = await prisma.tripPackage.update({
      where: { id },
      data,
      include: {
        planner: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json({ trip: updated });
  } catch (error) {
    console.error("PATCH /api/admin/trips/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update trip package." },
      { status: 500 }
    );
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
    await prisma.tripPackage.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/trips/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete trip package." },
      { status: 500 }
    );
  }
}
