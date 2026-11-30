import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ authenticated: false, application: null });
  }

  try {
    const application = await prisma.partnerApplication.findFirst({
      where: {
        OR: [{ userId: user.id }, { email: user.email }],
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      authenticated: true,
      role: user.role,
      application,
    });
  } catch (error) {
    console.error("GET /api/partner-applications/status error:", error);
    return NextResponse.json(
      { error: "Failed to check application status." },
      { status: 500 }
    );
  }
}
