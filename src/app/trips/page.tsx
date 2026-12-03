"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpDown,
  Calendar,
  CheckCircle2,
  Compass,
  Filter,
  Loader2,
  MapPin,
  Search,
  Users,
  X,
  Map,
  LayoutGrid,
} from "lucide-react";
import { TripDayItem } from "@/lib/trips";
import { ALL_INDIAN_CITIES, ALL_INDIAN_STATES_AND_UTS } from "@/lib/india-data";
import { IndiaMapExplorer } from "@/components/IndiaMapExplorer";
import { useLanguage } from "@/context/LanguageContext";
import { trState } from "@/lib/translations";

interface PublicTrip {
  id: string;
  title: string;
  originCity: string;
  destination: string;
  state: string;
  durationDays: number;
  price: number;
  maxGroupSize: number;
  languages: string;
  pickupPoint: string;
  coverImage: string;
  galleryImages: string[];
  summary: string;
  itinerary: TripDayItem[];
  status: string;
  planner: {
    id: string;
    name: string;
    profilePhoto: string;
  };
}

function TripsCatalogContent() {
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const searchParams = useSearchParams();
  const [trips, setTrips] = useState<PublicTrip[]>([]);
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [stateFilter, setStateFilter] = useState("All");
  const [maxDays, setMaxDays] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [sortBy, setSortBy] = useState<string>(
    searchParams.get("sort") || "recommended"
  );

  useEffect(() => {
    const loadTrips = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/trips", { cache: "no-store" });
        const data = await res.json();
        setTrips(data.trips || []);
      } catch {
        setTrips([]);
      } finally {
        setLoading(false);
      }
    };
    loadTrips();
  }, []);

  const uniqueStates = useMemo(() => {
    const s = Array.from(new Set(trips.map((t) => t.state))).sort();
    return ["All", ...s];
  }, [trips]);

  const filteredTrips = useMemo(() => {
    const q = query.trim().toLowerCase();
    return trips.filter((t) => {
      if (stateFilter !== "All" && t.state !== stateFilter) return false;
      if (maxDays !== "All" && t.durationDays > Number(maxDays)) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.originCity.toLowerCase().includes(q) ||
        t.destination.toLowerCase().includes(q) ||
        t.state.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q)
      );
    });
  }, [trips, query, stateFilter, maxDays]);

  const sortedTrips = useMemo(() => {
    const list = [...filteredTrips];
    if (sortBy === "duration-asc") {
      list.sort((a, b) => a.durationDays - b.durationDays);
    } else if (sortBy === "duration-desc") {
      list.sort((a, b) => b.durationDays - a.durationDays);
    } else if (sortBy === "title-asc") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [filteredTrips, sortBy]);

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#FBFBFA] to-white border-b border-neutral-200/80 py-7 sm:py-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-xs font-extrabold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5 text-[#00AA6C]" />
                {t("trips.eyebrow", "Admin-Reviewed Multi-Day Indian Expeditions")}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#07241A] tracking-tight">
                {t("trips.pageHeading", "Curated Multi-Day Trip Packages")}
              </h1>
              <p className="text-xs sm:text-sm text-[#355246] leading-relaxed max-w-2xl">
                {t("trips.pageSub", "Inspect full day-by-day plans, overnight stays, and real route photos for every day before you book securely in INR with Travago Pay.")}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "सत्यापित टूर" : "Live Circuits"}
                </p>
                <p className="text-lg font-black text-[#008F5A] mt-0.5">{trips.length} {isHi ? "पैकेज" : "Tours"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "राज्य व क्षेत्र" : "Destinations"}
                </p>
                <p className="text-lg font-black text-[#07241A] mt-0.5">{Math.max(uniqueStates.length - 1, 0)} {isHi ? "राज्य" : "States"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "एडमिन जांच" : "Moderation"}
                </p>
                <p className="text-xs font-extrabold text-[#006B43] mt-1">{isHi ? "100% सत्यापित प्लान" : "Admin Inspected"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "सुरक्षा" : "Payments"}
                </p>
                <p className="text-xs font-extrabold text-[#006B43] mt-1">Razorpay &amp; GST</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 animate-fade-in-up">
        <div className="bg-white rounded-3xl border border-neutral-200/90 p-4 sm:p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              list="trip-search-cities"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("trips.searchPh", "Search destination e.g. Kedarnath, Spiti, Leh, Manali...")}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
            />
            <datalist id="trip-search-cities">
              {ALL_INDIAN_CITIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>

          <div className="md:col-span-3">
            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-full border border-neutral-300 text-sm bg-white font-medium outline-none focus:ring-2 focus:ring-[#00AA6C]"
            >
              <option value="All">{t("trips.allStates", "All 36 States & UTs")}</option>
              {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                <option key={st} value={st}>
                  {trState(st, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={maxDays}
              onChange={(e) => setMaxDays(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-full border border-neutral-300 text-sm bg-white font-medium outline-none focus:ring-2 focus:ring-[#00AA6C]"
            >
              <option value="All">{t("trips.anyDuration", "Any Duration")}</option>
              <option value="3">{t("trips.upTo3", "Up to 3 Days")}</option>
              <option value="5">{t("trips.upTo5", "Up to 5 Days")}</option>
              <option value="7">{t("trips.upTo7", "Up to 7 Days")}</option>
            </select>
          </div>

          <div className="md:col-span-1 flex items-center justify-end">
            {(query || stateFilter !== "All" || maxDays !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setStateFilter("All");
                  setMaxDays("All");
                }}
                className="px-3 py-2 text-xs font-bold text-[#006B43] hover:underline whitespace-nowrap"
              >
                {t("common.reset", "Reset")}
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 mb-4">
          <p className="text-sm font-bold text-neutral-700 flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-[#00AA6C]" />
            {isHi
              ? `${sortedTrips.length} एडमिन-स्वीकृत टूर पैकेज दिखाए जा रहे हैं`
              : `Showing ${sortedTrips.length} Admin-Approved Trip Package${sortedTrips.length === 1 ? "" : "s"}`}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle: Grid vs Map */}
            <div className="flex items-center gap-1 p-1 bg-[#F2F1EC] rounded-full border border-neutral-200/80">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white text-black shadow-xs"
                    : "text-neutral-600 hover:text-black"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" /> {t("trips.gridView", "Grid")}
              </button>
              <button
                type="button"
                onClick={() => setViewMode("map")}
                className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === "map"
                    ? "bg-[#00AA6C] text-black font-extrabold shadow-xs"
                    : "text-neutral-600 hover:text-black"
                }`}
              >
                <Map className="w-3.5 h-3.5" /> {t("trips.mapView", "India Map")}
              </button>
            </div>

            {/* Modern TripAdvisor Interactive Pill Tabs for Sorting */}
            <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider hidden sm:inline">
                {t("common.sort", "Sort:")}
              </span>
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2F1EC] rounded-full border border-neutral-200/80">
                {[
                  { id: "recommended", label: t("trips.sortRecommended", "Recommended") },
                  { id: "duration-asc", label: t("trips.sortShortest", "Shortest Duration") },
                  { id: "duration-desc", label: t("trips.sortLongest", "Longest Duration") },
                  { id: "title-asc", label: t("trips.sortAZ", "Name A–Z") },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortBy(opt.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      sortBy === opt.id
                        ? "bg-black text-white shadow-xs"
                        : "text-neutral-600 hover:text-black hover:bg-white/80"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive India Map Explorer Banner/Modal when Map View selected */}
        {viewMode === "map" && (
          <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
            <IndiaMapExplorer
              selectedState={stateFilter}
              onSelectState={(st) => setStateFilter(st)}
              target="trips"
            />
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-96 rounded-2xl bg-neutral-100 animate-pulse"
              />
            ))}
          </div>
        ) : sortedTrips.length === 0 ? (
          <div className="rounded-3xl bg-[#F2F1EC] p-12 text-center space-y-3">
            <p className="text-lg font-extrabold text-black">
              {t("trips.noMatch", "No approved trips match your filters")}
            </p>
            <p className="text-sm text-neutral-600">
              {t("trips.clearTry", "Try clearing filters or submit your own multi-day route in Trip Planner Studio.")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedTrips.map((trip) => (
              <Link
                key={trip.id}
                href={`/trips/${trip.id}`}
                className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden card-interactive flex flex-col shadow-xs"
              >
                <div className="relative h-56 overflow-hidden bg-neutral-100">
                  <img
                    src={trip.coverImage}
                    alt={trip.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-xs font-extrabold inline-flex items-center gap-1.5 border border-white/10 shadow-xs">
                    <Calendar className="w-3.5 h-3.5 text-[#34E0A1]" />
                    {trip.durationDays} {t("trips.days", "Days")} / {Math.max(1, trip.durationDays - 1)} {t("trips.nights", "Nights")}
                  </span>
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#34E0A1] text-black text-xs font-black shadow-xs">
                    {trState(trip.state, language)}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-extrabold text-[#00AA6C] uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {trip.originCity} → {trip.destination}
                    </p>
                    <h2 className="text-lg font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors line-clamp-2">
                      {trip.title}
                    </h2>
                    <p className="text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                      {trip.summary}
                    </p>

                    {/* Day-by-day preview photo strip */}
                    <div className="pt-1 flex items-center gap-1.5">
                      {trip.itinerary.slice(0, 5).map((d) => (
                        <div
                          key={d.day}
                          className="relative w-10 h-10 rounded-xl overflow-hidden border border-neutral-200 shrink-0 group-hover:border-[#00AA6C]/40 transition-colors"
                          title={`Day ${d.day}: ${d.title}`}
                        >
                          <img
                            src={d.photo || trip.coverImage}
                            alt={`Day ${d.day}`}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-0 inset-x-0 bg-black/75 text-[9px] text-white font-bold text-center">
                            D{d.day}
                          </span>
                        </div>
                      ))}
                      {trip.itinerary.length > 5 && (
                        <span className="text-xs font-bold text-neutral-500 pl-1">
                          +{trip.itinerary.length - 5}d
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold text-neutral-500 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {isHi ? `आयोजक: ${trip.planner.name}` : `By ${trip.planner.name}`}
                      </p>
                      <p className="text-xs font-bold text-[#00AA6C] flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" />
                        {t("trips.verifiedItinerary", "Verified Itinerary & Stays")}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-900 group-hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 btn-shimmer group-hover:translate-x-0.5 shadow-2xs">
                      {t("trips.viewPlan", "View Plan")}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Bottom Partner Section for Tour Planners & Captains */}
        <div className="mt-16 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-neutral-800">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#34E0A1] text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              {isHi ? "ट्रिप प्लानर स्टूडियो • पार्टनर नेटवर्क" : "Trip Planner Studio • Partner Network"}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {isHi ? "क्या आप एक एक्सपीडिशन लीडर या टूर ऑपरेटर हैं?" : "Are you an Expedition Leader or Tour Operator?"}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {isHi
                ? "Travago पर अपने बहु-दिवसीय टूर पैकेज, ग्रुप प्रस्थान तिथियां और स्टे पैकेज प्रकाशित करें और पूरे भारत से सत्यापित यात्रियों की बुकिंग पाएं।"
                : "Publish your curated multi-day itineraries, group departure dates, and inclusive stay packages on Travago. Reach thousands of verified travellers across India with guaranteed INR payouts."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/join/planner"
              className="px-6 py-3 rounded-full bg-[#00AA6C] hover:bg-[#008A57] text-white text-xs sm:text-sm font-extrabold transition-all shadow-md hover:scale-105"
            >
              {isHi ? "अपनी यात्रा लिस्ट करें →" : "List Your Trip →"}
            </Link>
            <Link
              href="/planner/dashboard"
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold transition-colors"
            >
              {isHi ? "प्लानर स्टूडियो" : "Planner Studio"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TripsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#00AA6C]" />
        </div>
      }
    >
      <TripsCatalogContent />
    </Suspense>
  );
}
