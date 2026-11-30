import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const auth = await requireAdmin();
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const destination = String(body.destination ?? "").trim();
    const state = String(body.state ?? "Rajasthan").trim();
    const originCity = String(body.originCity ?? "Delhi / Jaipur").trim();
    const durationDays = Number(body.durationDays) || 3;
    const price = Number(body.price) || 9999;
    const maxGroupSize = Number(body.maxGroupSize) || 12;
    const pickupPoint = String(body.pickupPoint ?? "City Airport / Central Railway Station").trim();
    const summary = String(body.summary ?? "").trim();
    const inclusions = String(body.inclusions ?? "Accommodation, Daily Breakfast & Dinner, AC Transport, Tour Captain").trim();
    const exclusions = String(body.exclusions ?? "Personal expenses, Airfare/Train fare, Camera fees").trim();
    const coverImage = String(body.coverImage || "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80");
    const status = String(body.status ?? "Approved").trim();

    if (!title || !destination) {
      return NextResponse.json(
        { error: "Trip title and destination are required." },
        { status: 400 }
      );
    }

    // Default itinerary items
    const sampleItinerary = [
      {
        dayNumber: 1,
        title: `Arrival in ${destination} & Heritage Walking Tour`,
        description: `Check into hotel, traditional welcome drink, evening visit to historic monuments and local bazaar.`,
        overnightStay: `Boutique Heritage Hotel, ${destination}`,
        photoUrl: coverImage,
      },
      {
        dayNumber: 2,
        title: `Scenic Sightseeing & Sunset Photography`,
        description: `Early morning sunrise shoot, curated exploration of landmark forts and lakes, culinary food tasting.`,
        overnightStay: `Boutique Heritage Hotel, ${destination}`,
        photoUrl: coverImage,
      },
    ];

    const itineraryJson = JSON.stringify(body.itinerary || sampleItinerary);
    const galleryJson = JSON.stringify(body.galleryImages || [coverImage]);

    // Admin user as planner or first planner user
    const plannerUser = await prisma.user.findFirst({
      where: { role: { in: ["planner", "admin"] } },
    });

    const trip = await prisma.tripPackage.create({
      data: {
        plannerId: plannerUser ? plannerUser.id : auth.user.id,
        title,
        originCity,
        destination,
        state,
        durationDays,
        price,
        maxGroupSize,
        pickupPoint,
        coverImage,
        galleryImages: galleryJson,
        summary: summary || `${durationDays}-day curated travel expedition to ${destination}, ${state}. Fully escorted with boutique stays and local transport.`,
        inclusions,
        exclusions,
        itinerary: itineraryJson,
        status,
      },
      include: {
        planner: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json({ trip });
  } catch (error) {
    console.error("Admin create trip error:", error);
    return NextResponse.json(
      { error: "Failed to create trip package." },
      { status: 500 }
    );
  }
}
