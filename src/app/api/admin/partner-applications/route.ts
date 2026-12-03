import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const applications = await prisma.partnerApplication.findMany({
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
            verifiedAt: true,
            createdAt: true,
            creatorProfile: { select: { id: true, slug: true, displayName: true, isVerified: true } },
            businessProfile: { select: { id: true, companyName: true, isVerified: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const pendingCount = applications.filter((a) => a.status === "Pending Review").length;

    return NextResponse.json({ applications, pendingCount });
  } catch (error) {
    console.error("GET /api/admin/partner-applications error:", error);
    return NextResponse.json(
      { error: "Failed to load partner applications." },
      { status: 500 }
    );
  }
}
