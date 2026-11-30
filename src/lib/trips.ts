export interface TripDayItem {
  day: number;
  title: string;
  description: string;
  stay: string;
  meals: string;
  photo: string;
}

const DEFAULT_TRIP_PHOTO =
  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80";

export function parseTripItinerary(raw: string): TripDayItem[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item, idx) => ({
      day: Number(item.day) || idx + 1,
      title: String(item.title ?? `Day ${idx + 1}`),
      description: String(item.description ?? ""),
      stay: String(item.stay ?? ""),
      meals: String(item.meals ?? ""),
      photo: String(item.photo || DEFAULT_TRIP_PHOTO),
    }));
  } catch {
    return [];
  }
}

export function parseGalleryImages(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((u) => String(u ?? "").trim())
      .filter((u) => u.length > 0);
  } catch {
    return [];
  }
}

export function buildEmptyItinerary(days: number, existing: TripDayItem[] = []): TripDayItem[] {
  const safeDays = Math.max(1, Math.min(20, days));
  const result: TripDayItem[] = [];
  for (let i = 1; i <= safeDays; i++) {
    const prev = existing[i - 1];
    result.push(
      prev
        ? { ...prev, day: i }
        : {
            day: i,
            title: `Day ${i}: Route & Sightseeing`,
            description: "",
            stay: "",
            meals: "Breakfast & Dinner",
            photo: DEFAULT_TRIP_PHOTO,
          }
    );
  }
  return result;
}
