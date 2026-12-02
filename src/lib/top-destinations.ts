import { prisma } from "@/lib/prisma";
import { getPlatformSettings } from "@/lib/platform-settings";
import {
  ALL_INDIAN_STATES_AND_UTS,
  IndianStateInfo,
  getStateDirectoryInfo,
  normalizeStateKey,
} from "@/lib/india-data";

export interface TopDestinationCard extends IndianStateInfo {
  canonicalState: string;
  creatorsCount: number;
  tripsCount: number;
  bookingsCount: number;
  campaignsCount: number;
  score: number;
}

const CURATED_FALLBACK_ORDER = [
  "Rajasthan",
  "Kerala",
  "Uttarakhand",
  "Ladakh (UT)",
  "Himachal Pradesh",
  "Goa",
  "Meghalaya",
  "Uttar Pradesh",
  "Maharashtra",
  "West Bengal",
  "Jammu & Kashmir (UT)",
  "Sikkim",
];

export async function getLiveTopDestinations(limit = 8): Promise<{
  mode: "auto" | "manual";
  manualStates: string[];
  topDestinations: TopDestinationCard[];
  allStateStats: TopDestinationCard[];
  normalizedCreatorCounts: Record<string, number>;
}> {
  const [settings, creators, trips, bookings, campaigns] = await Promise.all([
    getPlatformSettings(),
    prisma.creatorProfile.findMany({
      select: { state: true },
    }),
    prisma.tripPackage.findMany({
      where: { status: "Approved" },
      select: { state: true },
    }),
    prisma.tripBooking.findMany({
      select: { trip: { select: { state: true } } },
    }),
    prisma.campaign.findMany({
      where: { status: "Open" },
      select: { state: true },
    }),
  ]);

  const creatorMap: Record<string, number> = {};
  const tripMap: Record<string, number> = {};
  const bookingMap: Record<string, number> = {};
  const campaignMap: Record<string, number> = {};

  for (const c of creators) {
    const k = normalizeStateKey(c.state);
    creatorMap[k] = (creatorMap[k] || 0) + 1;
  }
  for (const t of trips) {
    const k = normalizeStateKey(t.state);
    tripMap[k] = (tripMap[k] || 0) + 1;
  }
  for (const b of bookings) {
    if (b.trip?.state) {
      const k = normalizeStateKey(b.trip.state);
      bookingMap[k] = (bookingMap[k] || 0) + 1;
    }
  }
  for (const camp of campaigns) {
    const k = normalizeStateKey(camp.state);
    campaignMap[k] = (campaignMap[k] || 0) + 1;
  }

  const buildCard = (stateName: string): TopDestinationCard => {
    const info = getStateDirectoryInfo(stateName, settings.stateOverrides);
    const key = normalizeStateKey(info.state);
    const creatorsCount = creatorMap[key] || 0;
    const tripsCount = tripMap[key] || 0;
    const bookingsCount = bookingMap[key] || 0;
    const campaignsCount = campaignMap[key] || 0;
    const score =
      creatorsCount * 3 +
      tripsCount * 4 +
      bookingsCount * 2 +
      campaignsCount * 2;
    return {
      ...info,
      canonicalState: info.state,
      creatorsCount,
      tripsCount,
      bookingsCount,
      campaignsCount,
      score,
    };
  };

  // Build full 36 states stats sorted by live score + curated order
  const fallbackRank = new Map(
    CURATED_FALLBACK_ORDER.map((s, idx) => [normalizeStateKey(s), idx])
  );

  const allStateStats: TopDestinationCard[] = ALL_INDIAN_STATES_AND_UTS.map(
    buildCard
  ).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const rankA = fallbackRank.get(normalizeStateKey(a.canonicalState)) ?? 999;
    const rankB = fallbackRank.get(normalizeStateKey(b.canonicalState)) ?? 999;
    if (rankA !== rankB) return rankA - rankB;
    return a.canonicalState.localeCompare(b.canonicalState);
  });

  const mode = settings.topDestinationsMode === "manual" ? "manual" : "auto";
  const manualStates = Array.isArray(settings.topDestinations)
    ? settings.topDestinations.filter(Boolean)
    : [];

  let topDestinations: TopDestinationCard[];
  if (mode === "manual" && manualStates.length > 0) {
    const seen = new Set<string>();
    const chosen: TopDestinationCard[] = [];
    for (const s of manualStates) {
      const k = normalizeStateKey(s);
      if (!seen.has(k)) {
        seen.add(k);
        chosen.push(buildCard(s));
      }
    }
    topDestinations = chosen.slice(0, limit);
  } else {
    topDestinations = allStateStats.slice(0, limit);
  }

  // Also map raw keys cleanly for lookup compatibility
  const normalizedCreatorCounts: Record<string, number> = {};
  for (const s of ALL_INDIAN_STATES_AND_UTS) {
    normalizedCreatorCounts[s] = creatorMap[normalizeStateKey(s)] || 0;
  }

  return {
    mode,
    manualStates,
    topDestinations,
    allStateStats,
    normalizedCreatorCounts,
  };
}
