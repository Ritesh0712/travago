import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, requireAdmin, verifyPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const currentPassword = String(body.currentPassword ?? "");
    const newPassword = String(body.newPassword ?? "");

    if (!currentPassword || newPassword.length < 8) {
      return NextResponse.json(
        {
          error:
            "Current password and a new password of at least 8 characters are required.",
        },
        { status: 400 }
      );
    }

    const adminUser = await prisma.user.findUnique({
      where: { id: auth.user.id },
    });

    if (!adminUser || !adminUser.passwordHash) {
      return NextResponse.json(
        { error: "Administrator account not found." },
        { status: 404 }
      );
    }

    const matches = await verifyPassword(currentPassword, adminUser.passwordHash);
    if (!matches) {
      return NextResponse.json(
        { error: "Current master password is incorrect." },
        { status: 401 }
      );
    }

    const newHash = await hashPassword(newPassword);
    await prisma.user.update({
      where: { id: adminUser.id },
      data: { passwordHash: newHash },
    });

    return NextResponse.json({
      success: true,
      message: "Master Administrator password updated securely.",
    });
  } catch (error) {
    console.error("Admin password change error:", error);
    return NextResponse.json(
      { error: "Failed to update password." },
      { status: 500 }
    );
  }
}
