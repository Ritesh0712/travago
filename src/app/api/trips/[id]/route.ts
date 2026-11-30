import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth } from "@/lib/auth";
import {
  buildEmptyItinerary,
  parseGalleryImages,
  parseTripItinerary,
  TripDayItem,
} from "@/lib/trips";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getSessionUser();

    const trip = await prisma.tripPackage.findUnique({
      where: { id },
      include: {
        planner: {
          select: { id: true, name: true, email: true, profilePhoto: true },
        },
        _count: { select: { bookings: true } },
      },
    });

    if (!trip) {
      return NextResponse.json({ error: "Trip not found." }, { status: 404 });
    }

    const isOwnerOrAdmin =
      user && (user.id === trip.plannerId || user.role === "admin");
    if (trip.status !== "Approved" && !isOwnerOrAdmin) {
      return NextResponse.json(
        { error: "This trip is currently pending admin approval." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      trip: {
        ...trip,
        itinerary: parseTripItinerary(trip.itinerary),
        galleryImages: parseGalleryImages(trip.galleryImages),
        bookingCount: trip._count.bookings,
      },
    });
  } catch (error) {
    console.error("GET /api/trips/[id] error:", error);
    return NextResponse.json({ error: "Failed to load trip." }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await params;
    const existing = await prisma.tripPackage.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Trip not found." }, { status: 404 });
    }

    if (
      existing.plannerId !== auth.user.id &&
      auth.user.role !== "admin"
    ) {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    const body = await req.json();
    const durationDays =
      typeof body.durationDays !== "undefined"
        ? Math.max(1, Math.min(20, Number(body.durationDays) || existing.durationDays))
        : existing.durationDays;

    const existingDays = parseTripItinerary(existing.itinerary);
    const updatedItinerary: TripDayItem[] = Array.isArray(body.itinerary)
      ? buildEmptyItinerary(
          durationDays,
          body.itinerary.map((d: Record<string, unknown>, idx: number) => ({
            day: idx + 1,
            title: String(d.title ?? `Day ${idx + 1}`).trim(),
            description: String(d.description ?? "").trim(),
            stay: String(d.stay ?? "").trim(),
            meals: String(d.meals ?? "").trim(),
            photo: String(d.photo ?? existing.coverImage).trim(),
          }))
        )
      : existingDays;

    const updatedGallery: string[] = Array.isArray(body.galleryImages)
      ? body.galleryImages.map((u: unknown) => String(u ?? "").trim()).filter(Boolean)
      : parseGalleryImages(existing.galleryImages);

    const updated = await prisma.tripPackage.update({
      where: { id },
      data: {
        title: typeof body.title === "string" ? body.title.trim() : existing.title,
        originCity:
          typeof body.originCity === "string"
            ? body.originCity.trim()
            : existing.originCity,
        destination:
          typeof body.destination === "string"
            ? body.destination.trim()
            : existing.destination,
        state: typeof body.state === "string" ? body.state.trim() : existing.state,
        durationDays,
        price:
          typeof body.price !== "undefined" && Number(body.price) > 0
            ? Number(body.price)
            : existing.price,
        maxGroupSize:
          typeof body.maxGroupSize !== "undefined"
            ? Math.max(1, Number(body.maxGroupSize) || existing.maxGroupSize)
            : existing.maxGroupSize,
        languages:
          typeof body.languages === "string"
            ? body.languages.trim()
            : existing.languages,
        pickupPoint:
          typeof body.pickupPoint === "string"
            ? body.pickupPoint.trim()
            : existing.pickupPoint,
        coverImage:
          typeof body.coverImage === "string" && body.coverImage.trim()
            ? body.coverImage.trim()
            : existing.coverImage,
        galleryImages: JSON.stringify(updatedGallery),
        summary:
          typeof body.summary === "string" ? body.summary.trim() : existing.summary,
        inclusions:
          typeof body.inclusions === "string"
            ? body.inclusions.trim()
            : existing.inclusions,
        exclusions:
          typeof body.exclusions === "string"
            ? body.exclusions.trim()
            : existing.exclusions,
        itinerary: JSON.stringify(updatedItinerary),
        // Re-submit for Admin Review whenever a planner edits their trip
        status: auth.user.role === "admin" ? existing.status : "Pending Review",
        adminNote: auth.user.role === "admin" ? existing.adminNote : null,
      },
    });

    return NextResponse.json({
      trip: {
        ...updated,
        itinerary: updatedItinerary,
        galleryImages: updatedGallery,
      },
    });
  } catch (error) {
    console.error("PATCH /api/trips/[id] error:", error);
    return NextResponse.json({ error: "Failed to update trip." }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const { id } = await params;
    const existing = await prisma.tripPackage.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Trip not found." }, { status: 404 });
    }

    if (
      existing.plannerId !== auth.user.id &&
      auth.user.role !== "admin"
    ) {
      return NextResponse.json({ error: "Forbidden." }, { status: 403 });
    }

    await prisma.tripPackage.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/trips/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete trip." }, { status: 500 });
  }
}
