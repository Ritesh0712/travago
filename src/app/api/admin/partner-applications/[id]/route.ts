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

    // Locate linked user by userId or email
    let targetUserId = application.userId;
    if (!targetUserId) {
      const found = await prisma.user.findUnique({
        where: { email: application.email },
        select: { id: true },
      });
      if (found) targetUserId = found.id;
    }

    if (status === "Approved" && targetUserId) {
      const existingUser = await prisma.user.findUnique({
        where: { id: targetUserId },
        select: { id: true, phone: true, role: true },
      });

      const phoneDigits = application.phone.replace(/\D/g, "");
      const candidatePhone = phoneDigits.length >= 10 ? phoneDigits.slice(-10) : null;
      let canSetPhone = false;
      if (!existingUser?.phone && candidatePhone) {
        const collision = await prisma.user.findUnique({
          where: { phone: candidatePhone },
          select: { id: true },
        });
        canSetPhone = !collision;
      }

      await prisma.user.update({
        where: { id: targetUserId },
        data: {
          isVerified: true,
          verifiedAt: new Date(),
          verificationDocType: application.documentType,
          verificationDocNumber: application.documentNumber,
          ...(application.type === "planner" ? { role: "planner" } : {}),
          ...(application.profilePhoto &&
          application.profilePhoto !== "/images/avatar-default.svg"
            ? { profilePhoto: application.profilePhoto }
            : {}),
          ...(canSetPhone && candidatePhone ? { phone: candidatePhone } : {}),
        },
      });

      // Also sync CreatorProfile or BusinessProfile verification badges if present
      const creatorProfile = await prisma.creatorProfile.findUnique({
        where: { userId: targetUserId },
        select: { id: true },
      });
      if (creatorProfile) {
        await prisma.creatorProfile.update({
          where: { id: creatorProfile.id },
          data: { isVerified: true, status: "Approved" },
        });
      }

      const businessProfile = await prisma.businessProfile.findUnique({
        where: { userId: targetUserId },
        select: { id: true, gstin: true },
      });
      if (businessProfile) {
        await prisma.businessProfile.update({
          where: { id: businessProfile.id },
          data: {
            isVerified: true,
            ...(application.documentType.toLowerCase().includes("gstin") && !businessProfile.gstin
              ? { gstin: application.documentNumber }
              : {}),
          },
        });
      }
    } else if (status === "Rejected" && targetUserId) {
      const otherApproved = await prisma.partnerApplication.findFirst({
        where: {
          userId: targetUserId,
          id: { not: id },
          status: "Approved",
        },
        select: { id: true },
      });
      if (!otherApproved) {
        await prisma.user.update({
          where: { id: targetUserId },
          data: { isVerified: false },
        });
      }
    }

    const updated = await prisma.partnerApplication.update({
      where: { id },
      data: {
        status,
        adminNote,
        reviewedAt: new Date(),
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            role: true,
            profilePhoto: true,
            isVerified: true,
          },
        },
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
