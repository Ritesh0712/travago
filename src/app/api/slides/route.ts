import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const slides = await prisma.heroSlide.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    return NextResponse.json({ slides });
  } catch (error) {
    console.error("GET /api/slides error:", error);
    return NextResponse.json(
      { error: "Failed to load hero slides." },
      { status: 500 }
    );
  }
}
