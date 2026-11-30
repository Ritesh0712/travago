import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;

    const creator = await prisma.creatorProfile.findUnique({
      where: { slug },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            profilePhoto: true,
          },
        },
        services: {
          where: { isActive: true },
        },
        portfolios: {
          orderBy: { sortOrder: "asc" },
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                profilePhoto: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!creator) {
      return NextResponse.json(
        { error: "Creator not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ creator });
  } catch (error) {
    console.error("GET /api/creators/[slug] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch creator profile." },
      { status: 500 }
    );
  }
}
