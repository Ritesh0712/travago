import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin, hashPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const companyName = String(body.companyName ?? "").trim();
    const brandType = String(body.brandType ?? "Hotel & Resort").trim();
    const city = String(body.city ?? "Jaipur").trim();
    const state = String(body.state ?? "Rajasthan").trim();
    const description = String(body.description ?? "").trim();
    const website = body.website ? String(body.website).trim() : null;
    const gstin = body.gstin ? String(body.gstin).trim() : null;
    const isVerified = Boolean(body.isVerified);
    const email = String(body.email ?? "").trim().toLowerCase();

    if (!companyName) {
      return NextResponse.json(
        { error: "Company / Hotel name is required." },
        { status: 400 }
      );
    }

    let user;
    if (email) {
      user = await prisma.user.findUnique({ where: { email } });
    }

    if (!user) {
      const slug = companyName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const generatedEmail = email || `contact@${slug}.travago.in`;
      const pwd = await hashPassword("business123");
      user = await prisma.user.create({
        data: {
          name: companyName,
          email: generatedEmail,
          role: "business",
          passwordHash: pwd,
        },
      });
    } else {
      await prisma.user.update({
        where: { id: user.id },
        data: { role: "business" },
      });
    }

    const business = await prisma.businessProfile.create({
      data: {
        userId: user.id,
        companyName,
        brandType,
        city,
        state,
        description: description || `${companyName} is a premier ${brandType} operating in ${city}, ${state}.`,
        website,
        gstin,
        isVerified,
      },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    return NextResponse.json({ business });
  } catch (error) {
    console.error("Admin create business error:", error);
    return NextResponse.json(
      { error: "Failed to create business profile." },
      { status: 500 }
    );
  }
}
