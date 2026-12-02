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
    const status = String(body.status ?? "").trim();

    if (!["Pending", "Shortlisted", "Accepted", "Rejected", "Withdrawn"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid application status." },
        { status: 400 }
      );
    }

    const updated = await prisma.campaignApplication.update({
      where: { id },
      data: { status },
      include: {
        campaign: { select: { id: true, title: true, destination: true, budget: true } },
        creator: { select: { id: true, displayName: true, slug: true, city: true } },
      },
    });

    return NextResponse.json({ application: updated });
  } catch (error) {
    console.error("Admin update campaign application error:", error);
    return NextResponse.json(
      { error: "Failed to update application status." },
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
    await prisma.campaignApplication.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete campaign application error:", error);
    return NextResponse.json(
      { error: "Failed to delete application." },
      { status: 500 }
    );
  }
}
