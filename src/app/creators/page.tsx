"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  Camera,
  CheckCircle2,
  Compass,
  Filter,
  Flame,
  Instagram,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Users,
  Video,
  X,
  Map,
  LayoutGrid,
} from "lucide-react";
import { CreatorCard, CreatorCardData } from "@/components/CreatorCard";
import { ALL_INDIAN_STATES_AND_UTS } from "@/lib/india-data";
import { IndiaMapExplorer } from "@/components/IndiaMapExplorer";
import { useLanguage } from "@/context/LanguageContext";
import { trCategory, trState } from "@/lib/translations";

const CATEGORIES = [
  "All",
  "Travel Photographer",
  "Drone Videographer",
  "Instagram Reel Creator",
  "Travel Influencer",
  "Travel Filmmaker",
  "UGC Creator",
  "Food & Travel Creator",
];

function CreatorsMarketplaceContent() {
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const searchParams = useSearchParams();
  const [creators, setCreators] = useState<CreatorCardData[]>([]);
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState(searchParams.get("q") || searchParams.get("city") || searchParams.get("language") || "");
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [selectedState, setSelectedState] = useState(
    searchParams.get("state") || "All"
  );
  const [maxBudget, setMaxBudget] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [sortBy, setSortBy] = useState<string>(
    searchParams.get("sort") || "recommended"
  );

  useEffect(() => {
    const fetchCreators = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/creators", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && Array.isArray(data.creators)) {
          setCreators(data.creators);
        }
      } catch (err) {
        console.error("Failed to load creators:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCreators();
  }, []);

  const filteredCreators = useMemo(() => {
    const q = query.trim().toLowerCase();
    return creators.filter((c) => {
      if (selectedCategory !== "All") {
        const matchesCategory =
          c.primaryCategory.toLowerCase().includes(selectedCategory.toLowerCase()) ||
          (c.tagline && c.tagline.toLowerCase().includes(selectedCategory.toLowerCase()));
        if (!matchesCategory) return false;
      }
      if (selectedState !== "All") {
        const stateNorm = selectedState.replace(" (UT)", "").toLowerCase();
        if (!c.state.toLowerCase().includes(stateNorm)) {
          return false;
        }
      }
      if (maxBudget !== "All" && c.startingPrice > Number(maxBudget)) {
        return false;
      }
      if (!q) return true;
      return (
        c.displayName.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.primaryCategory.toLowerCase().includes(q) ||
        c.bio.toLowerCase().includes(q) ||
        (c.tagline && c.tagline.toLowerCase().includes(q))
      );
    });
  }, [creators, query, selectedCategory, selectedState, maxBudget]);

  const sortedCreators = useMemo(() => {
    const list = [...filteredCreators];
    if (sortBy === "rating-desc") {
      list.sort((a, b) => b.ratings - a.ratings);
    } else if (sortBy === "followers-desc") {
      list.sort((a, b) => (b.instagramFollowers || 0) - (a.instagramFollowers || 0));
    } else if (sortBy === "price-asc") {
      list.sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.startingPrice - a.startingPrice);
    }
    return list;
  }, [filteredCreators, sortBy]);

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#FBFBFA] to-white border-b border-neutral-200/80 py-7 sm:py-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-xs font-extrabold uppercase tracking-wider">
                <Camera className="w-3.5 h-3.5 text-[#00AA6C]" />
                {t("creators.eyebrow", "Verified Travel Creator Marketplace • India")}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#07241A] tracking-tight">
                {t("creators.pageHeading", "Hire Top Travel Photographers & Creators")}
              </h1>
              <p className="text-xs sm:text-sm text-[#355246] leading-relaxed max-w-2xl">
                {t("creators.pageSub", "Book vetted travel photographers, 4K FPV drone videographers, and viral Reels creators for luxury resorts, expedition campaigns, and private holidays.")}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "सत्यापित क्रिएटर्स" : "Live Creators"}
                </p>
                <p className="text-lg font-black text-[#008F5A] mt-0.5">{creators.length} {isHi ? "प्रोफाइल" : "Pros"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "श्रेणियाँ" : "Specialties"}
                </p>
                <p className="text-lg font-black text-[#07241A] mt-0.5">{CATEGORIES.length - 1} {isHi ? "कौशल" : "Niches"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "पेमेंट सुरक्षा" : "Protection"}
                </p>
                <p className="text-xs font-extrabold text-[#006B43] mt-1">Travago Pay Escrow</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "कवरेज" : "Coverage"}
                </p>
                <p className="text-xs font-extrabold text-[#006B43] mt-1">{isHi ? "पूरा भारत (36)" : "All 36 States/UTs"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Pills Strip */}
      <section className="border-b border-neutral-200 bg-[#FAFAF8] sticky top-[68px] z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#00AA6C] text-white shadow-sm scale-102"
                  : "bg-white text-neutral-700 border border-neutral-300/80 hover:border-[#00AA6C] hover:text-[#00AA6C]"
              }`}
            >
              {trCategory(cat, language)}
            </button>
          ))}
        </div>
      </section>

      {/* Filter and Results Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6 animate-fade-in-up">
        {/* Search & Location Bar */}
        <div className="bg-white rounded-3xl border border-neutral-200/90 p-4 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("creators.searchPh", "Search creator name, city, drone, lifestyle...")}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              aria-label="Filter by state"
              className="w-full px-4 py-2.5 rounded-full border border-neutral-300 text-sm font-medium bg-white focus:ring-2 focus:ring-[#00AA6C] outline-none cursor-pointer"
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
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              aria-label="Filter by budget"
              className="w-full px-4 py-2.5 rounded-full border border-neutral-300 text-sm font-medium bg-white focus:ring-2 focus:ring-[#00AA6C] outline-none cursor-pointer"
            >
              <option value="All">{t("creators.anyBudget", "Any Starting Budget")}</option>
              <option value="10000">{t("creators.under10k", "Under ₹10,000")}</option>
              <option value="15000">{t("creators.under15k", "Under ₹15,000")}</option>
              <option value="25000">{t("creators.under25k", "Under ₹25,000")}</option>
            </select>
          </div>

          <div className="md:col-span-1 flex items-center justify-end">
            {(query || selectedCategory !== "All" || selectedState !== "All" || maxBudget !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("All");
                  setSelectedState("All");
                  setMaxBudget("All");
                }}
                className="px-3 py-2 text-xs font-bold text-[#006B43] hover:underline whitespace-nowrap cursor-pointer"
              >
                {t("common.reset", "Reset")}
              </button>
            )}
          </div>
        </div>

        {/* Results Count & Interactive TripAdvisor Sorting Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-sm font-bold text-neutral-700 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#00AA6C]" />
            {isHi ? (
              <>
                <strong className="text-black font-extrabold">{sortedCreators.length}</strong>{" "}
                सत्यापित ट्रैवल क्रिएटर्स दिखाए जा रहे हैं
              </>
            ) : (
              <>
                Showing{" "}
                <strong className="text-black font-extrabold">
                  {sortedCreators.length}
                </strong>{" "}
                verified travel creator{sortedCreators.length === 1 ? "" : "s"}
              </>
            )}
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

            <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider hidden sm:inline">
                {t("common.sort", "Sort:")}
              </span>
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2F1EC] rounded-full border border-neutral-200/80">
                {[
                  { id: "recommended", label: t("trips.sortRecommended", "Recommended") },
                  { id: "rating-desc", label: t("creators.sortTopRated", "Top Rated ★") },
                  { id: "followers-desc", label: t("creators.sortFollowers", "Most Followers") },
                  { id: "price-asc", label: t("creators.sortPriceLow", "Price: Low to High") },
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
              selectedState={selectedState}
              onSelectState={(st) => setSelectedState(st)}
              target="creators"
            />
          </div>
        )}

        {/* Symmetrical Grid of Creator Cards */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-96 rounded-2xl bg-neutral-100 animate-pulse border border-neutral-200"
              />
            ))}
          </div>
        ) : sortedCreators.length === 0 ? (
          <div className="rounded-3xl bg-[#F2F1EC] p-12 text-center space-y-3 border border-neutral-200">
            <Compass className="w-10 h-10 text-neutral-400 mx-auto" />
            <h3 className="text-lg font-bold text-black">
              {isHi ? "कोई क्रिएटर आपके फ़िल्टर से मेल नहीं खाता" : "No creators match your current filters"}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto">
              {isHi
                ? "अन्य सत्यापित भारतीय ट्रैवल क्रिएटर्स देखने के लिए श्रेणी, राज्य या बजट फ़िल्टर बदलें।"
                : "Try adjusting your category, location, or budget filters to explore other verified Indian travel creators."}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
                setSelectedState("All");
                setMaxBudget("All");
              }}
              className="px-5 py-2.5 rounded-full bg-black text-white text-xs font-bold"
            >
              {isHi ? "सभी फ़िल्टर हटाएं" : "Clear All Filters"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCreators.map((creator) => (
              <CreatorCard key={creator.id} creator={creator} />
            ))}
          </div>
        )}

        {/* Bottom Partner Section for Travel Creators & Brands */}
        <div className="mt-16 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-neutral-800">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#34E0A1] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {isHi ? "क्रिएटर व ब्रांड पार्टनरशिप" : "Creator & Brand Partnership"}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {isHi ? "क्या आप एक ट्रैवल क्रिएटर या टूरिज्म ब्रांड हैं?" : "Are you a Travel Creator or Tourism Brand?"}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {isHi
                ? "ट्रैवल क्रिएटर्स बुकिंग शुल्क का 90% हिस्सा रखते हैं और स्पॉन्सर्ड होटल ट्रिप्स का लाभ उठाते हैं। होटल व ब्रांड एस्क्रो सुरक्षा के साथ क्रिएटर्स हायर कर सकते हैं।"
                : "Travel creators keep 90% of booking fees and access sponsored hotel trips. Resorts, hotels, and brands can publish campaigns to hire top talent with escrow security."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/creator/register"
              className="px-6 py-3 rounded-full bg-[#00AA6C] hover:bg-[#008A57] text-white text-xs sm:text-sm font-extrabold transition-all shadow-md hover:scale-105"
            >
              {t("home.joinCreatorCta", "Join as Creator")} →
            </Link>
            <Link
              href="/business/register"
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold transition-colors"
            >
              {isHi ? "अभियान पोस्ट करें" : "Post a Campaign"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CreatorsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="w-8 h-8 rounded-full border-2 border-black border-t-transparent animate-spin" />
        </div>
      }
    >
      <CreatorsMarketplaceContent />
    </Suspense>
  );
}
