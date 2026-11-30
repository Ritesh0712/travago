import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser, requireAuth } from "@/lib/auth";
import {
  buildEmptyItinerary,
  parseGalleryImages,
  parseTripItinerary,
  TripDayItem,
} from "@/lib/trips";

export async function GET(req: NextRequest) {
  try {
    const mine = req.nextUrl.searchParams.get("mine") === "true";
    const user = await getSessionUser();

    if (mine) {
      if (!user) {
        return NextResponse.json(
          { error: "Authentication required." },
          { status: 401 }
        );
      }

      const myTrips = await prisma.tripPackage.findMany({
        where: user.role === "admin" ? undefined : { plannerId: user.id },
        include: {
          planner: {
            select: { id: true, name: true, email: true, profilePhoto: true },
          },
          _count: { select: { bookings: true } },
        },
        orderBy: { createdAt: "desc" },
      });

      return NextResponse.json({
        trips: myTrips.map((t) => ({
          ...t,
          itinerary: parseTripItinerary(t.itinerary),
          galleryImages: parseGalleryImages(t.galleryImages),
          bookingCount: t._count.bookings,
        })),
      });
    }

    // Public catalog strictly returns ONLY Admin-Approved trips
    const approvedTrips = await prisma.tripPackage.findMany({
      where: { status: "Approved" },
      include: {
        planner: {
          select: { id: true, name: true, profilePhoto: true },
        },
        _count: { select: { bookings: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      trips: approvedTrips.map((t) => ({
        ...t,
        itinerary: parseTripItinerary(t.itinerary),
        galleryImages: parseGalleryImages(t.galleryImages),
        bookingCount: t._count.bookings,
      })),
    });
  } catch (error) {
    console.error("GET /api/trips error:", error);
    return NextResponse.json(
      { error: "Failed to load trip packages." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAuth();
  if ("errorResponse" in auth) return auth.errorResponse;

  if (auth.user.role !== "planner" && auth.user.role !== "admin") {
    return NextResponse.json(
      { error: "Only Trip Planner accounts can publish trip packages." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const originCity = String(body.originCity ?? "").trim();
    const destination = String(body.destination ?? "").trim();
    const state = String(body.state ?? "Uttarakhand").trim();
    const durationDays = Math.max(1, Math.min(20, Number(body.durationDays) || 1));
    const price = Number(body.price);
    const maxGroupSize = Math.max(1, Math.min(60, Number(body.maxGroupSize) || 12));
    const languages = String(body.languages ?? "Hindi, English").trim();
    const pickupPoint = String(body.pickupPoint ?? "").trim();
    const coverImage =
      typeof body.coverImage === "string" && body.coverImage.trim()
        ? body.coverImage.trim()
        : "/images/trip-default.svg";
    const summary = String(body.summary ?? "").trim();
    const inclusions = String(body.inclusions ?? "").trim();
    const exclusions = String(body.exclusions ?? "").trim();

    if (!title || !originCity || !destination || !summary || !pickupPoint) {
      return NextResponse.json(
        {
          error:
            "Title, origin city, destination, pickup point, and summary are required.",
        },
        { status: 400 }
      );
    }

    if (Number.isNaN(price) || price <= 0) {
      return NextResponse.json(
        { error: "Package price in INR (₹) must be greater than 0." },
        { status: 400 }
      );
    }

    const rawGallery: string[] = Array.isArray(body.galleryImages)
      ? body.galleryImages.map((u: unknown) => String(u ?? "").trim()).filter(Boolean)
      : [];

    const incomingItinerary: TripDayItem[] = Array.isArray(body.itinerary)
      ? body.itinerary.map((d: Record<string, unknown>, idx: number) => ({
          day: idx + 1,
          title: String(d.title ?? `Day ${idx + 1}`).trim() || `Day ${idx + 1}`,
          description: String(d.description ?? "").trim(),
          stay: String(d.stay ?? "").trim(),
          meals: String(d.meals ?? "").trim(),
          photo:
            typeof d.photo === "string" && d.photo.trim()
              ? d.photo.trim()
              : coverImage,
        }))
      : [];

    const itinerary = buildEmptyItinerary(durationDays, incomingItinerary);

    // Every planner-submitted trip enters Admin Review queue ("Pending Review")
    const created = await prisma.tripPackage.create({
      data: {
        plannerId: auth.user.id,
        title,
        originCity,
        destination,
        state,
        durationDays,
        price,
        maxGroupSize,
        languages,
        pickupPoint,
        coverImage,
        galleryImages: JSON.stringify(rawGallery),
        summary,
        inclusions: inclusions || "Local transport, stay & local sightseeing",
        exclusions: exclusions || "Personal expenses & travel insurance",
        itinerary: JSON.stringify(itinerary),
        status: "Pending Review",
      },
      include: {
        planner: {
          select: { id: true, name: true, email: true, profilePhoto: true },
        },
      },
    });

    return NextResponse.json(
      {
        trip: {
          ...created,
          itinerary,
          galleryImages: rawGallery,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/trips error:", error);
    return NextResponse.json(
      { error: "Failed to create trip package." },
      { status: 500 }
    );
  }
}
