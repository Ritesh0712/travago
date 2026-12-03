import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ authenticated: false, application: null });
  }

  try {
    const applications = await prisma.partnerApplication.findMany({
      where: {
        OR: [{ userId: user.id }, { email: user.email }],
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      authenticated: true,
      role: user.role,
      isVerified: user.isVerified,
      verificationDocType: user.verificationDocType,
      verificationDocNumber: user.verificationDocNumber,
      application: applications[0] ?? null,
      applications,
    });
  } catch (error) {
    console.error("GET /api/partner-applications/status error:", error);
    return NextResponse.json(
      { error: "Failed to check application status." },
      { status: 500 }
    );
  }
}
