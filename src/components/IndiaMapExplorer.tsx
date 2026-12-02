"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Sparkles,
  Compass,
  ArrowRight,
  Camera,
  Layers,
  ChevronRight,
  Check,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trState } from "@/lib/translations";

export interface IndiaHub {
  id: string;
  name: string;
  state: string;
  tagline: string;
  highlights: string[];
  x: number; // percentage across map SVG (0 - 100)
  y: number; // percentage down map SVG (0 - 100)
  coverImage: string;
  tripsCount: number;
  creatorsCount: number;
}

export const INDIA_TRAVEL_HUBS: IndiaHub[] = [
  {
    id: "ladakh",
    name: "Ladakh & Pangong",
    state: "Ladakh (UT)",
    tagline: "Roof of the World • High Altitude Passes & Glacial Lakes",
    highlights: ["Khardung La (17,982 ft)", "Pangong Tso Blue Waters", "Nubra Sand Dunes"],
    x: 36,
    y: 14,
    coverImage: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=600&q=80",
    tripsCount: 2,
    creatorsCount: 3,
  },
  {
    id: "spiti",
    name: "Spiti & Manali",
    state: "Himachal Pradesh",
    tagline: "The Middle Land • Ancient Monasteries & Stargazing",
    highlights: ["Key Monastery", "Chandratal Glacial Lake", "Atal Tunnel Pass"],
    x: 39,
    y: 22,
    coverImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    tripsCount: 2,
    creatorsCount: 2,
  },
  {
    id: "uttarakhand",
    name: "Kedarnath & Rishikesh",
    state: "Uttarakhand",
    tagline: "Devbhoomi • Himalayan Char Dham & Holy Ganga Ghats",
    highlights: ["Kedarnath Jyotirlinga", "Rishikesh Yoga Ghats", "Tungnath Trek"],
    x: 45,
    y: 26,
    coverImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=80",
    tripsCount: 2,
    creatorsCount: 2,
  },
  {
    id: "rajasthan",
    name: "Jaipur, Jaisalmer & Udaipur",
    state: "Rajasthan",
    tagline: "Land of Kings • Golden Forts, Dunes & Regal Lakes",
    highlights: ["Amer & Mehrangarh Forts", "Thar Desert Camp", "Lake Pichola"],
    x: 27,
    y: 37,
    coverImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80",
    tripsCount: 2,
    creatorsCount: 3,
  },
  {
    id: "varanasi",
    name: "Varanasi & Prayagraj",
    state: "Uttar Pradesh",
    tagline: "Spiritual Cradle • Ganga Aarti & Ancient Civilization",
    highlights: ["Dashashwamedh Ganga Aarti", "Kashi Vishwanath Temple", "Sarnath Stupa"],
    x: 52,
    y: 39,
    coverImage: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=600&q=80",
    tripsCount: 1,
    creatorsCount: 2,
  },
  {
    id: "meghalaya",
    name: "Meghalaya & Kaziranga",
    state: "Meghalaya",
    tagline: "Abode of Clouds • Living Root Bridges & Crystal Rivers",
    highlights: ["Cherrapunji Waterfalls", "Umngot River Dawki", "Nohkalikai Falls"],
    x: 82,
    y: 39,
    coverImage: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=600&q=80",
    tripsCount: 1,
    creatorsCount: 2,
  },
  {
    id: "goa",
    name: "Goa Coastline",
    state: "Goa",
    tagline: "Sun, Sand & Heritage • Portuguese Architecture & Waves",
    highlights: ["Vagator & Palolem Cliffs", "Fontainhas Heritage Walk", "Dudhsagar Waterfalls"],
    x: 30,
    y: 71,
    coverImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=600&q=80",
    tripsCount: 2,
    creatorsCount: 4,
  },
  {
    id: "kerala",
    name: "Munnar & Alleppey",
    state: "Kerala",
    tagline: "God's Own Country • Emerald Backwaters & Spice Hills",
    highlights: ["Alleppey Houseboat Stay", "Munnar Tea Estates", "Periyar Rainforest"],
    x: 37,
    y: 86,
    coverImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=600&q=80",
    tripsCount: 2,
    creatorsCount: 3,
  },
];

interface IndiaMapExplorerProps {
  selectedState?: string;
  onSelectState?: (state: string) => void;
  target?: "trips" | "creators";
}

export function IndiaMapExplorer({
  selectedState = "All",
  onSelectState,
  target = "trips",
}: IndiaMapExplorerProps) {
  const { language, t } = useLanguage();
  const [activeHub, setActiveHub] = useState<IndiaHub>(INDIA_TRAVEL_HUBS[0]);

  const handleHubClick = (hub: IndiaHub) => {
    setActiveHub(hub);
    if (onSelectState) {
      onSelectState(hub.state);
    }
  };

  return (
    <div className="w-full bg-neutral-900 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 shadow-xl overflow-hidden relative">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00AA6C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-neutral-800 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-[#00AA6C] text-black flex items-center justify-center font-bold">
              <Compass className="w-4 h-4 animate-spin-slow" />
            </span>
            <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white">
              {t("map.heading", "Interactive India Map Explorer")}
            </h3>
          </div>
          <p className="text-xs text-neutral-400 mt-1">
            {target === "trips"
              ? t("map.subTrips", "Click any pin on the map to discover verified circuit tours across India.")
              : t("map.subCreators", "Click any pin on the map to discover verified creators & drone pilots across India.")}
          </p>
        </div>

        {selectedState !== "All" && (
          <button
            onClick={() => onSelectState && onSelectState("All")}
            className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
          >
            {t("map.resetAll", "Reset to All India")} ({trState(selectedState, language)}) &times;
          </button>
        )}
      </div>

      {/* Grid: Map on Left, Active Hub Preview Card on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 relative z-10 items-center">
        {/* SVG Map Canvas */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[420px] aspect-[4/5] bg-neutral-950/60 rounded-3xl border border-neutral-800/80 p-4 shadow-inner">
            {/* India Contour SVG Background */}
            <svg
              viewBox="0 0 100 120"
              className="w-full h-full text-neutral-800 fill-current opacity-40 select-none pointer-events-none"
            >
              {/* Generalized Stylized Map of India */}
              <path
                d="M 33 6 Q 37 4, 43 7 Q 48 11, 46 19 Q 53 23, 56 28 Q 63 29, 69 31 Q 79 31, 87 34 Q 92 38, 87 43 Q 80 43, 76 40 Q 68 44, 62 47 Q 56 55, 50 63 Q 48 72, 45 83 Q 42 94, 39 105 Q 36 94, 32 82 Q 28 73, 27 60 Q 23 50, 20 44 Q 22 36, 27 33 Q 30 24, 33 16 Z"
                stroke="#333"
                strokeWidth="0.8"
                fill="none"
              />
              {/* Subtle Latitude/Longitude Grid Lines */}
              <line x1="10" y1="30" x2="90" y2="30" stroke="#222" strokeDasharray="1,2" strokeWidth="0.5" />
              <line x1="10" y1="60" x2="90" y2="60" stroke="#222" strokeDasharray="1,2" strokeWidth="0.5" />
              <line x1="10" y1="90" x2="90" y2="90" stroke="#222" strokeDasharray="1,2" strokeWidth="0.5" />
              <line x1="35" y1="5" x2="35" y2="110" stroke="#222" strokeDasharray="1,2" strokeWidth="0.5" />
              <line x1="60" y1="5" x2="60" y2="110" stroke="#222" strokeDasharray="1,2" strokeWidth="0.5" />
            </svg>

            {/* Hub Pins */}
            {INDIA_TRAVEL_HUBS.map((hub) => {
              const isSelected = activeHub.id === hub.id || selectedState === hub.state;
              return (
                <div
                  key={hub.id}
                  style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                  onClick={() => handleHubClick(hub)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20"
                >
                  {/* Outer Pulsing Ring */}
                  {isSelected && (
                    <span className="absolute -inset-2 rounded-full bg-[#00AA6C]/30 animate-ping pointer-events-none" />
                  )}

                  {/* Pin Dot */}
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
                      isSelected
                        ? "bg-[#00AA6C] text-black scale-125 ring-4 ring-[#00AA6C]/40"
                        : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:scale-110 border border-neutral-600"
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                  </div>

                  {/* Pin Label Tooltip */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 mt-1.5 px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider whitespace-nowrap transition-all shadow-md pointer-events-none ${
                      isSelected
                        ? "bg-[#00AA6C] text-black font-extrabold opacity-100"
                        : "bg-black/80 text-white/80 opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {hub.name.split(" ")[0]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Hub Detail Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-neutral-950/80 rounded-2xl border border-neutral-800 overflow-hidden shadow-lg">
            <div className="relative h-44 w-full overflow-hidden">
              <img
                src={activeHub.coverImage}
                alt={activeHub.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded-full bg-[#00AA6C] text-black font-extrabold text-[11px] shadow-xs">
                  {trState(activeHub.state, language)}
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <h4 className="text-xl font-black text-white font-display">
                  {activeHub.name}
                </h4>
                <p className="text-xs text-neutral-300 font-medium line-clamp-1">
                  {activeHub.tagline}
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 space-y-4">
              {/* Highlights */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400 block">
                  {t("map.topSpots", "Top Attractions & Photo Spots")}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeHub.highlights.map((spot) => (
                    <span
                      key={spot}
                      className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-300 font-medium flex items-center gap-1"
                    >
                      <Check className="w-3 h-3 text-[#00AA6C]" /> {spot}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-neutral-800/80">
                <div className="bg-neutral-900/60 p-3 rounded-xl border border-neutral-800 text-center">
                  <span className="text-lg font-black text-[#34E0A1] block">
                    {activeHub.tripsCount} {t("map.circuits", "Circuits")}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase">
                    {t("map.multiDayTours", "Multi-Day Tours")}
                  </span>
                </div>
                <div className="bg-neutral-900/60 p-3 rounded-xl border border-neutral-800 text-center">
                  <span className="text-lg font-black text-white block">
                    {activeHub.creatorsCount} {t("map.pros", "Pros")}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase">
                    {t("map.photoDrone", "Photographers & Drone")}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectState && onSelectState(activeHub.state)}
                  className="w-full py-3 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  {t("map.explore", "Explore")} {trState(activeHub.state.replace(" (UT)", ""), language)} ({target === "trips" ? t("home.toursBadge", "Tours") : t("nav.creators", "Creators")}) →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
