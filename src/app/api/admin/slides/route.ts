import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const slides = await prisma.heroSlide.findMany({
      orderBy: { sortOrder: "asc" },
    });
    return NextResponse.json({ slides });
  } catch (error) {
    console.error("GET /api/admin/slides error:", error);
    return NextResponse.json(
      { error: "Failed to load hero slides." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const subtitle = String(body.subtitle ?? "").trim();
    const badge = body.badge ? String(body.badge).trim() : null;
    const image =
      typeof body.image === "string" && body.image.trim()
        ? body.image.trim()
        : "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=80";
    const ctaLink = typeof body.ctaLink === "string" ? body.ctaLink.trim() : "";
    const ctaText = ctaLink
      ? (String(body.ctaText ?? "").trim() || "Explore Now")
      : "";
    const sortOrder = Number(body.sortOrder) || 0;
    const isActive = body.isActive !== undefined ? Boolean(body.isActive) : true;

    if (!title) {
      return NextResponse.json(
        { error: "Slide title/text is required." },
        { status: 400 }
      );
    }

    const created = await prisma.heroSlide.create({
      data: {
        title,
        subtitle,
        badge,
        image,
        ctaText,
        ctaLink,
        sortOrder,
        isActive,
      },
    });

    return NextResponse.json({ slide: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/slides error:", error);
    return NextResponse.json(
      { error: "Failed to create hero slide." },
      { status: 500 }
    );
  }
}
