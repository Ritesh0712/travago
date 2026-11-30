import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const category =
      req.nextUrl.searchParams.get("category")?.trim().toLowerCase() || "";
    const query = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() || "";

    const products = await prisma.affiliateProduct.findMany({
      orderBy: { createdAt: "desc" },
    });

    const filtered = products.filter((p) => {
      if (category && category !== "all" && p.category.toLowerCase() !== category) {
        return false;
      }
      if (query) {
        const text = `${p.name} ${p.description} ${p.category}`.toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });

    const categories = Array.from(
      new Set(products.map((p) => p.category))
    ).sort();

    return NextResponse.json({ products: filtered, categories });
  } catch (error) {
    console.error("List products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch affiliate products." },
      { status: 500 }
    );
  }
}
