"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpDown,
  Camera,
  Compass,
  Flame,
  Globe2,
  Languages,
  Map as MapIcon,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  ALL_INDIAN_CITIES,
  ALL_INDIAN_STATES_AND_UTS,
  INDIAN_LANGUAGES_LIST,
} from "@/lib/india-data";
import { useLanguage } from "@/context/LanguageContext";

type SearchTab = "all" | "trips" | "creators" | "states" | "languages" | "shop";

const TABS: Array<{
  id: SearchTab;
  labelKey: string;
  label: string;
  phKey: string;
  placeholder: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "all",
    labelKey: "search.tabAll",
    label: "Search All",
    phKey: "search.phAll",
    placeholder: "Places to go, creators, Kedarnath trips...",
    icon: Globe2,
  },
  {
    id: "trips",
    labelKey: "search.tabTrips",
    label: "Trip Packages",
    phKey: "search.phTrips",
    placeholder: "Search Rishikesh to Kedarnath, Spiti Valley, Meghalaya...",
    icon: MapIcon,
  },
  {
    id: "creators",
    labelKey: "search.tabCreators",
    label: "Travel Creators",
    phKey: "search.phCreators",
    placeholder: "Search creator name, drone videographers, reel makers...",
    icon: Camera,
  },
  {
    id: "states",
    labelKey: "search.tabStates",
    label: "States & UTs",
    phKey: "search.phStates",
    placeholder: "Enter an Indian state (Rajasthan, Ladakh, Goa, Kerala...)",
    icon: MapPin,
  },
  {
    id: "languages",
    labelKey: "search.tabLanguages",
    label: "By Language",
    phKey: "search.phLanguages",
    placeholder: "Find creators in Hindi, Tamil, Malayalam, Marathi...",
    icon: Languages,
  },
  {
    id: "shop",
    labelKey: "search.tabShop",
    label: "Travel Gear",
    phKey: "search.phShop",
    placeholder: "Search backpacks, trekking shoes, power banks...",
    icon: ShoppingBag,
  },
];

const TRENDING_SEARCHES = [
  { label: "Kedarnath Yatra", hi: "केदारनाथ यात्रा", type: "trips", query: "Kedarnath" },
  { label: "Goa Reel Creators", hi: "गोवा रील क्रिएटर्स", type: "creators", query: "Goa" },
  { label: "Rajasthan Photographers", hi: "राजस्थान फोटोग्राफर्स", type: "creators", query: "Rajasthan" },
  { label: "Spiti 4x4 Expedition", hi: "स्पीति 4x4 अभियान", type: "trips", query: "Spiti" },
  { label: "Kerala Drone Shoots", hi: "केरल ड्रोन शूट", type: "creators", query: "Kerala" },
  { label: "Manali Travel Filmmakers", hi: "मनाली फिल्ममेकर्स", type: "creators", query: "Himachal Pradesh" },
];

export function TripadvisorHeroSearch() {
  const router = useRouter();
  const { language: appLang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<SearchTab>("all");
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  // Dynamic live search suggestions
  const liveSuggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) return [];

    const matchedStates = ALL_INDIAN_STATES_AND_UTS.filter((s) =>
      s.toLowerCase().includes(q)
    ).slice(0, 3).map((name) => ({ name, type: "State / UT", icon: MapPin, href: `/creators?state=${encodeURIComponent(name)}` }));

    const matchedCities = ALL_INDIAN_CITIES.filter((c) =>
      c.toLowerCase().includes(q)
    ).slice(0, 4).map((name) => ({ name, type: "Destination / City", icon: Compass, href: `/creators?city=${encodeURIComponent(name)}` }));

    return [...matchedStates, ...matchedCities];
  }, [query]);

  const executeSearch = (targetQuery: string, overrideTab?: SearchTab) => {
    const tabToUse = overrideTab || activeTab;
    const q = targetQuery.trim();

    if (tabToUse === "shop") {
      router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
      return;
    }

    if (tabToUse === "trips") {
      const p = new URLSearchParams();
      if (q) p.set("q", q);
      if (sortBy && sortBy !== "recommended") p.set("sort", sortBy);
      router.push(p.toString() ? `/trips?${p.toString()}` : "/trips");
      return;
    }

    const params = new URLSearchParams();
    if (tabToUse === "states" && q) {
      params.set("state", q);
    } else if (tabToUse === "languages" && q) {
      params.set("language", q);
    } else if (q) {
      params.set("q", q);
    }

    if (language) {
      params.set("language", language);
    }
    if (sortBy && sortBy !== "recommended") {
      params.set("sort", sortBy);
    }

    const qs = params.toString();
    router.push(qs ? `/creators?${qs}` : "/creators");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    executeSearch(query);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-3 sm:space-y-4">
      {/* Tripadvisor Horizontal Category Tabs */}
      <div className="flex items-center justify-start sm:justify-center gap-2 sm:gap-5 overflow-x-auto pb-1 no-scrollbar">
        {TABS.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setShowSuggestions(false);
              }}
              className={`inline-flex items-center gap-1.5 sm:gap-2 pb-2 pt-1 px-1 text-xs sm:text-sm font-bold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                active
                  ? "border-black text-black"
                  : "border-transparent text-neutral-600 hover:text-black"
              }`}
            >
              <tab.icon className="w-4 h-4 shrink-0" />
              <span>{t(tab.labelKey, tab.label)}</span>
            </button>
          );
        })}
      </div>

      {/* Tripadvisor Signature Search Bar with Built-in Sorting */}
      <div className="relative">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl sm:rounded-full border-2 border-neutral-200 shadow-[0_6px_28px_rgba(0,0,0,0.08)] hover:border-neutral-300 transition-colors p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
        >
          {/* Text Input */}
          <div className="flex-1 flex items-center gap-2.5 px-3">
            <Search className="w-5 h-5 text-neutral-700 shrink-0" />
            <input
              type="text"
              name="q"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder={t(currentTab.phKey, currentTab.placeholder)}
              aria-label="Search destinations, creators, trips, or travel gear"
              className="w-full py-2 bg-transparent text-sm sm:text-base text-black placeholder:text-neutral-500 outline-none"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setShowSuggestions(false);
                }}
                className="p-1 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Language Selector */}
          {activeTab !== "shop" && (
            <div className="sm:border-l sm:border-neutral-200 sm:pl-3 px-2 sm:px-0">
              <select
                name="language"
                aria-label="Preferred Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full sm:w-36 py-2 px-1 bg-transparent text-xs sm:text-sm font-semibold text-neutral-800 outline-none cursor-pointer"
              >
                <option value="">{t("search.anyLang", "Any Language")}</option>
                {INDIAN_LANGUAGES_LIST.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Search Button */}
          <button
            type="submit"
            className="px-7 py-2.5 sm:py-3 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            {t("search.btn", "Search")}
          </button>
        </form>

        {/* Live Auto-Suggest Popup */}
        {showSuggestions && liveSuggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
            <div className="p-2 border-b border-neutral-100 bg-neutral-50/70 flex items-center justify-between text-[11px] font-bold text-neutral-500 uppercase tracking-wider px-3">
              <span>{t("search.matching", "Matching Destinations & Circuits")}</span>
              <button
                type="button"
                onClick={() => setShowSuggestions(false)}
                className="text-neutral-400 hover:text-black"
              >
                {t("common.close", "Close")}
              </button>
            </div>
            <div className="p-1.5 divide-y divide-neutral-100">
              {liveSuggestions.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setQuery(item.name);
                    setShowSuggestions(false);
                    router.push(item.href);
                  }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#EAFBF4] transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <item.icon className="w-4 h-4 text-[#006B43] shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-black group-hover:text-[#006B43]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-neutral-500">{item.type}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#006B43] opacity-0 group-hover:opacity-100 transition-opacity">
                    View →
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Trending Search Chips */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 pt-0.5 text-xs">
        <span className="inline-flex items-center gap-1 font-extrabold text-neutral-600 mr-1 text-[11px] uppercase tracking-wider">
          <Flame className="w-3.5 h-3.5 text-amber-500" />
          {appLang === "hi" ? "लोकप्रिय:" : "Popular:"}
        </span>
        {TRENDING_SEARCHES.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => {
              setQuery(chip.query);
              executeSearch(chip.query, chip.type as SearchTab);
            }}
            className="px-3 py-1 rounded-full bg-white hover:bg-neutral-100 text-neutral-700 hover:text-black border border-neutral-200/80 hover:border-black text-[11px] font-semibold transition-all shadow-2xs hover:scale-105 cursor-pointer"
          >
            {appLang === "hi" ? chip.hi : chip.label}
          </button>
        ))}
      </div>
    </div>
  );
}
