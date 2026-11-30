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

    const dataToUpdate: Record<string, unknown> = {};
    if (body.title !== undefined) dataToUpdate.title = String(body.title).trim();
    if (body.subtitle !== undefined) dataToUpdate.subtitle = String(body.subtitle).trim();
    if (body.badge !== undefined) dataToUpdate.badge = body.badge ? String(body.badge).trim() : null;
    if (body.image !== undefined) dataToUpdate.image = String(body.image).trim();
    if (body.ctaText !== undefined) dataToUpdate.ctaText = String(body.ctaText).trim();
    if (body.ctaLink !== undefined) dataToUpdate.ctaLink = String(body.ctaLink).trim();
    if (body.sortOrder !== undefined) dataToUpdate.sortOrder = Number(body.sortOrder) || 0;
    if (body.isActive !== undefined) dataToUpdate.isActive = Boolean(body.isActive);

    const updated = await prisma.heroSlide.update({
      where: { id },
      data: dataToUpdate,
    });

    return NextResponse.json({ slide: updated });
  } catch (error) {
    console.error("PATCH /api/admin/slides/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update hero slide." },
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
    await prisma.heroSlide.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/slides/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete hero slide." },
      { status: 500 }
    );
  }
}
