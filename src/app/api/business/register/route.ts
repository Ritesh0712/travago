import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const {
      companyName,
      brandType,
      website,
      logo,
      coverImage,
      description,
      city,
      state,
      gstin,
    } = body;

    if (!companyName || !brandType || !description || !city) {
      return NextResponse.json(
        { error: "Please provide Company Name, Brand Type, Description, and City." },
        { status: 400 }
      );
    }

    // Upgrade user role to business
    await prisma.user.update({
      where: { id: auth.user.id },
      data: { role: "business" },
    });

    const business = await prisma.businessProfile.upsert({
      where: { userId: auth.user.id },
      update: {
        companyName,
        brandType,
        website,
        logo: logo || auth.user.profilePhoto,
        coverImage,
        description,
        city,
        state: state || "Rajasthan",
        gstin,
        isVerified: true,
      },
      create: {
        userId: auth.user.id,
        companyName,
        brandType,
        website,
        logo: logo || auth.user.profilePhoto,
        coverImage,
        description,
        city,
        state: state || "Rajasthan",
        gstin,
        isVerified: true,
      },
    });

    return NextResponse.json({ business }, { status: 201 });
  } catch (error) {
    console.error("POST /api/business/register error:", error);
    return NextResponse.json(
      { error: "Failed to register business profile." },
      { status: 500 }
    );
  }
}
