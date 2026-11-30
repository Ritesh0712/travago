import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const creatorId = String(body.creatorId ?? "").trim();
    const clientUserId = String(body.clientUserId ?? auth.user.id).trim();
    const title = String(body.title ?? "").trim();
    const location = String(body.location ?? "Goa").trim();
    const startDate = String(body.startDate ?? new Date().toISOString().split("T")[0]).trim();
    const requirements = String(body.requirements ?? "Creator photoshoot package").trim();
    const totalAmount = Number(body.totalAmount) || 10000;
    const platformFee = Math.round(totalAmount * 0.1);
    const creatorEarnings = totalAmount - platformFee;
    const status = String(body.status ?? "Paid").trim();
    const paymentStatus = String(body.paymentStatus ?? "EscrowPaid").trim();

    if (!creatorId || !title) {
      return NextResponse.json(
        { error: "Creator ID and booking title are required." },
        { status: 400 }
      );
    }

    const booking = await prisma.marketplaceBooking.create({
      data: {
        creatorId,
        clientUserId,
        title,
        location,
        startDate,
        requirements,
        totalAmount,
        platformFee,
        creatorEarnings,
        status,
        paymentStatus,
        paymentTxnRef: `ADMIN-TXN-${Date.now().toString().slice(-6)}`,
      },
      include: {
        creator: { select: { displayName: true, primaryCategory: true } },
        client: { select: { name: true, email: true } },
      },
    });

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Admin create marketplace booking error:", error);
    return NextResponse.json(
      { error: "Failed to create marketplace booking." },
      { status: 500 }
    );
  }
}
