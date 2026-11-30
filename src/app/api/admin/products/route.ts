import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const description = String(body.description ?? "").trim();
    const category = String(body.category ?? "").trim();
    const affiliateLink = String(body.affiliateLink ?? body.affiliate_link ?? "").trim();
    const price = Number(body.price);
    const image =
      typeof body.image === "string" && body.image.trim()
        ? body.image.trim()
        : "/images/product-default.svg";

    if (!name || !description || !category || !affiliateLink || Number.isNaN(price) || price <= 0) {
      return NextResponse.json(
        { error: "All product fields and a positive price are required." },
        { status: 400 }
      );
    }

    const product = await prisma.affiliateProduct.create({
      data: {
        name,
        description,
        category,
        affiliateLink,
        price,
        image,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("Create product error:", error);
    return NextResponse.json(
      { error: "Failed to create affiliate product." },
      { status: 500 }
    );
  }
}
