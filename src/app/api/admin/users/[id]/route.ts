import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const ALLOWED_ROLES = ["traveller", "creator", "business", "planner", "admin"];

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

    if (body.role !== undefined) {
      const role = String(body.role).trim();
      if (!ALLOWED_ROLES.includes(role)) {
        return NextResponse.json(
          { error: `Invalid role. Allowed roles: ${ALLOWED_ROLES.join(", ")}` },
          { status: 400 }
        );
      }
      data.role = role;
    }

    if (body.name !== undefined && String(body.name).trim()) {
      data.name = String(body.name).trim();
    }

    if (body.email !== undefined && String(body.email).trim()) {
      data.email = String(body.email).trim().toLowerCase();
    }

    if (body.phone !== undefined) {
      const digits = String(body.phone).replace(/\D/g, "");
      data.phone = digits.length >= 10 ? digits.slice(-10) : null;
    }

    const updated = await prisma.user.update({
      where: { id },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ user: updated });
  } catch (error: any) {
    console.error("Admin update user error:", error);
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Email or phone is already taken by another account." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to update user." },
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
    if (id === auth.user.id) {
      return NextResponse.json(
        { error: "You cannot delete your own admin account." },
        { status: 400 }
      );
    }

    await prisma.user.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete user error:", error);
    return NextResponse.json(
      { error: "Failed to delete user." },
      { status: 500 }
    );
  }
}
