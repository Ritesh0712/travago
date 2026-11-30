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
    const status = String(body.status ?? "").trim(); // "Approved" | "Rejected" | "Pending Review"
    const adminNote = body.adminNote !== undefined ? String(body.adminNote).trim() : null;

    if (!["Approved", "Rejected", "Pending Review"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid status. Must be 'Approved', 'Rejected', or 'Pending Review'." },
        { status: 400 }
      );
    }

    const application = await prisma.partnerApplication.findUnique({
      where: { id },
    });

    if (!application) {
      return NextResponse.json(
        { error: "Partner application not found." },
        { status: 404 }
      );
    }

    // If Approved, activate user role as planner
    if (status === "Approved") {
      let targetUserId = application.userId;

      if (!targetUserId) {
        const found = await prisma.user.findUnique({
          where: { email: application.email },
        });
        if (found) targetUserId = found.id;
      }

      if (targetUserId) {
        // Upgrade user role to planner
        await prisma.user.update({
          where: { id: targetUserId },
          data: {
            role: "planner",
            profilePhoto: application.profilePhoto || undefined,
          },
        });
      }
    }

    const updated = await prisma.partnerApplication.update({
      where: { id },
      data: {
        status,
        adminNote,
      },
    });

    return NextResponse.json({ ok: true, application: updated });
  } catch (error) {
    console.error("PATCH /api/admin/partner-applications/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update partner application." },
      { status: 500 }
    );
  }
}
