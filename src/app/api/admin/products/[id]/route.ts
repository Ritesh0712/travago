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
    const data: Record<string, unknown> = {};

    if (typeof body.name === "string" && body.name.trim()) {
      data.name = body.name.trim();
    }
    if (typeof body.description === "string" && body.description.trim()) {
      data.description = body.description.trim();
    }
    if (typeof body.category === "string" && body.category.trim()) {
      data.category = body.category.trim();
    }
    if (typeof (body.affiliateLink ?? body.affiliate_link) === "string") {
      const link = String(body.affiliateLink ?? body.affiliate_link).trim();
      if (link) data.affiliateLink = link;
    }
    if (typeof body.image === "string" && body.image.trim()) {
      data.image = body.image.trim();
    }
    if (body.price !== undefined) {
      const price = Number(body.price);
      if (!Number.isNaN(price) && price > 0) data.price = price;
    }

    const product = await prisma.affiliateProduct.update({
      where: { id },
      data,
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Admin update product error:", error);
    return NextResponse.json(
      { error: "Failed to update product." },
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
    await prisma.affiliateProduct.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin delete product error:", error);
    return NextResponse.json(
      { error: "Failed to delete product." },
      { status: 500 }
    );
  }
}
