"use client";

import React, { useEffect, useMemo, useState } from "react";
import indiaMap from "@svg-maps/india";
import {
  Check,
  Compass,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trState } from "@/lib/translations";
import {
  canonicalizeIndianState,
  getStateDirectoryInfo,
  normalizeStateKey,
} from "@/lib/india-data";

interface SvgLocation {
  id: string;
  name: string;
  path: string;
}

const typedIndiaLocations: SvgLocation[] = indiaMap.locations || [];

export interface IndiaHub {
  id: string;
  name: string;
  shortLabel: string;
  state: string;
  svgId: string;
  tagline: string;
  highlights: string[];
  cx: number; // X coordinate in 0..612 SVG viewBox
  cy: number; // Y coordinate in 0..696 SVG viewBox
  coverImage: string;
  tripsCount: number;
  creatorsCount: number;
}

export const INDIA_TRAVEL_HUBS: IndiaHub[] = [
  {
    id: "ladakh",
    name: "Ladakh & Pangong",
    shortLabel: "Ladakh",
    state: "Ladakh (UT)",
    svgId: "jk",
    tagline: "Roof of the World • High Altitude Passes & Glacial Lakes",
    highlights: ["Khardung La (17,982 ft)", "Pangong Tso Blue Waters", "Nubra Sand Dunes"],
    cx: 196,
    cy: 56,
    coverImage: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    tripsCount: 2,
    creatorsCount: 3,
  },
  {
    id: "kashmir",
    name: "Srinagar & Gulmarg",
    shortLabel: "Kashmir",
    state: "Jammu & Kashmir (UT)",
    svgId: "jk",
    tagline: "Paradise on Earth • Dal Lake Shikaras & Alpine Meadows",
    highlights: ["Dal Lake Houseboats", "Gulmarg Gondola", "Pahalgam Pine Valleys"],
    cx: 146,
    cy: 68,
    coverImage: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
    tripsCount: 1,
    creatorsCount: 2,
  },
  {
    id: "spiti",
    name: "Spiti & Manali",
    shortLabel: "Himachal",
    state: "Himachal Pradesh",
    svgId: "hp",
    tagline: "The Middle Land • Ancient Monasteries & Stargazing",
    highlights: ["Key Monastery", "Chandratal Glacial Lake", "Atal Tunnel Pass"],
    cx: 191,
    cy: 135,
    coverImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    tripsCount: 2,
    creatorsCount: 2,
  },
  {
    id: "uttarakhand",
    name: "Kedarnath & Rishikesh",
    shortLabel: "Uttarakhand",
    state: "Uttarakhand",
    svgId: "ut",
    tagline: "Devbhoomi • Himalayan Char Dham & Holy Ganga Ghats",
    highlights: ["Kedarnath Jyotirlinga", "Rishikesh Yoga Ghats", "Tungnath Trek"],
    cx: 232,
    cy: 175,
    coverImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    tripsCount: 2,
    creatorsCount: 2,
  },
  {
    id: "rajasthan",
    name: "Jaipur, Jaisalmer & Udaipur",
    shortLabel: "Rajasthan",
    state: "Rajasthan",
    svgId: "rj",
    tagline: "Land of Kings • Golden Forts, Dunes & Regal Lakes",
    highlights: ["Amer & Mehrangarh Forts", "Thar Desert Camp", "Lake Pichola"],
    cx: 119,
    cy: 257,
    coverImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    tripsCount: 2,
    creatorsCount: 3,
  },
  {
    id: "varanasi",
    name: "Varanasi & Prayagraj",
    shortLabel: "Varanasi",
    state: "Uttar Pradesh",
    svgId: "up",
    tagline: "Spiritual Cradle • Ganga Aarti & Ancient Civilization",
    highlights: ["Dashashwamedh Ganga Aarti", "Kashi Vishwanath Temple", "Sarnath Stupa"],
    cx: 274,
    cy: 256,
    coverImage: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
    tripsCount: 1,
    creatorsCount: 2,
  },
  {
    id: "sikkim",
    name: "Gangtok & North Sikkim",
    shortLabel: "Sikkim",
    state: "Sikkim",
    svgId: "sk",
    tagline: "Himalayan Wonderland • Gurudongmar Lake & Kanchenjunga",
    highlights: ["Tsomgo Glacial Lake", "Yumthang Valley", "Rumtek Monastery"],
    cx: 425,
    cy: 235,
    coverImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    tripsCount: 1,
    creatorsCount: 2,
  },
  {
    id: "meghalaya",
    name: "Meghalaya & Shillong",
    shortLabel: "Meghalaya",
    state: "Meghalaya",
    svgId: "ml",
    tagline: "Abode of Clouds • Living Root Bridges & Crystal Rivers",
    highlights: ["Cherrapunji Waterfalls", "Umngot River Dawki", "Nohkalikai Falls"],
    cx: 484,
    cy: 283,
    coverImage: "https://images.unsplash.com/photo-1508873696983-2df57046475a?auto=format&fit=crop&w=800&q=80",
    tripsCount: 1,
    creatorsCount: 2,
  },
  {
    id: "goa",
    name: "Goa Coastline",
    shortLabel: "Goa",
    state: "Goa",
    svgId: "ga",
    tagline: "Sun, Sand & Heritage • Portuguese Architecture & Waves",
    highlights: ["Vagator & Palolem Cliffs", "Fontainhas Heritage Walk", "Dudhsagar Waterfalls"],
    cx: 122,
    cy: 512,
    coverImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    tripsCount: 2,
    creatorsCount: 4,
  },
  {
    id: "kerala",
    name: "Munnar & Alleppey",
    shortLabel: "Kerala",
    state: "Kerala",
    svgId: "kl",
    tagline: "God's Own Country • Emerald Backwaters & Spice Hills",
    highlights: ["Alleppey Houseboat Stay", "Munnar Tea Estates", "Periyar Rainforest"],
    cx: 166,
    cy: 615,
    coverImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    tripsCount: 2,
    creatorsCount: 3,
  },
];

const SVG_ID_TO_STATE: Record<string, string> = {
  an: "Andaman & Nicobar Islands (UT)",
  ch: "Chandigarh (UT)",
  dn: "Dadra & Nagar Haveli and Daman & Diu (UT)",
  dd: "Dadra & Nagar Haveli and Daman & Diu (UT)",
  dl: "Delhi (NCT)",
  jk: "Jammu & Kashmir (UT)",
  ld: "Lakshadweep (UT)",
  or: "Odisha",
  py: "Puducherry (UT)",
};

function resolveCanonicalStateFromSvg(locId: string, locName: string): string {
  if (SVG_ID_TO_STATE[locId]) return SVG_ID_TO_STATE[locId];
  return canonicalizeIndianState(locName);
}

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
  const isHi = language === "hi";

  const [activeHub, setActiveHub] = useState<IndiaHub>(() => {
    if (selectedState && selectedState !== "All") {
      const match = INDIA_TRAVEL_HUBS.find(
        (h) => normalizeStateKey(h.state) === normalizeStateKey(selectedState)
      );
      if (match) return match;
    }
    return INDIA_TRAVEL_HUBS[0];
  });

  const [customSelectedState, setCustomSelectedState] = useState<string | null>(
    null
  );
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const [liveStateStats, setLiveStateStats] = useState<
    Record<string, { creatorsCount: number; tripsCount: number }>
  >({});
  const [stateOverrides, setStateOverrides] = useState<
    Record<string, { image?: string; hubs?: string; highlight?: string; bestSeason?: string }>
  >({});

  // Load real live state creator/trip counts and admin state overrides
  useEffect(() => {
    let active = true;
    const loadMapStats = async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (active && json.settings?.stateOverrides) {
          setStateOverrides(json.settings.stateOverrides);
        }
        if (active && Array.isArray(json.allStateStats)) {
          const mapStats: Record<string, { creatorsCount: number; tripsCount: number }> = {};
          for (const item of json.allStateStats) {
            const key = normalizeStateKey(item.canonicalState || item.state);
            mapStats[key] = {
              creatorsCount: Number(item.creatorsCount) || 0,
              tripsCount: Number(item.tripsCount) || 0,
            };
          }
          setLiveStateStats(mapStats);
        }
      } catch {
        // silent fail
      }
    };
    loadMapStats();
    window.addEventListener("travago-settings-updated", loadMapStats);
    return () => {
      active = false;
      window.removeEventListener("travago-settings-updated", loadMapStats);
    };
  }, []);

  // Sync map selection whenever parent selectedState changes (e.g., URL ?state=Ladakh%20(UT))
  useEffect(() => {
    if (!selectedState || selectedState === "All") {
      setCustomSelectedState(null);
      return;
    }
    const norm = normalizeStateKey(selectedState);
    const matchingHub = INDIA_TRAVEL_HUBS.find(
      (h) => normalizeStateKey(h.state) === norm
    );
    if (matchingHub) {
      setActiveHub(matchingHub);
      setCustomSelectedState(null);
    } else {
      setCustomSelectedState(canonicalizeIndianState(selectedState));
    }
  }, [selectedState]);

  const activePreview = useMemo(() => {
    const baseState = customSelectedState || activeHub.state;
    const liveCounts = liveStateStats[normalizeStateKey(baseState)];
    const overrideInfo = getStateDirectoryInfo(baseState, stateOverrides);
    const hasCustomOverride = Boolean(
      stateOverrides &&
        Object.keys(stateOverrides).some(
          (k) => normalizeStateKey(k) === normalizeStateKey(baseState)
        )
    );

    if (customSelectedState) {
      return {
        state: overrideInfo.state,
        name: overrideInfo.hubs.split(",").slice(0, 2).join(" & ") || overrideInfo.state,
        tagline: `${overrideInfo.region} • ${overrideInfo.highlight}`,
        highlights: overrideInfo.hubs
          .split(",")
          .map((h) => h.trim())
          .filter(Boolean)
          .slice(0, 3),
        coverImage: overrideInfo.image,
        tripsCount: liveCounts?.tripsCount ?? 0,
        creatorsCount: liveCounts?.creatorsCount ?? 0,
      };
    }
    return {
      ...activeHub,
      coverImage: hasCustomOverride ? overrideInfo.image : activeHub.coverImage,
      tagline: hasCustomOverride ? `${overrideInfo.region} • ${overrideInfo.highlight}` : activeHub.tagline,
      highlights: hasCustomOverride
        ? overrideInfo.hubs.split(",").map((h) => h.trim()).filter(Boolean).slice(0, 3)
        : activeHub.highlights,
      tripsCount: liveCounts ? liveCounts.tripsCount : activeHub.tripsCount,
      creatorsCount: liveCounts ? liveCounts.creatorsCount : activeHub.creatorsCount,
    };
  }, [customSelectedState, activeHub, liveStateStats, stateOverrides]);

  const activeNormalizedState = normalizeStateKey(
    selectedState && selectedState !== "All"
      ? selectedState
      : activePreview.state
  );

  const handleHubClick = (hub: IndiaHub) => {
    setActiveHub(hub);
    setCustomSelectedState(null);
    if (onSelectState) {
      onSelectState(hub.state);
    }
  };

  const handleSvgStateClick = (locId: string, locName: string) => {
    const canonical = resolveCanonicalStateFromSvg(locId, locName);
    const norm = normalizeStateKey(canonical);

    // If Ladakh is currently selected and user clicks Jammu & Kashmir polygon or vice-versa, keep explicit match
    const matchingHub = INDIA_TRAVEL_HUBS.find(
      (h) => normalizeStateKey(h.state) === norm
    );

    if (matchingHub) {
      handleHubClick(matchingHub);
    } else {
      setCustomSelectedState(canonical);
      if (onSelectState) {
        onSelectState(canonical);
      }
    }
  };

  const isSvgLocationActive = (locId: string, locName: string) => {
    if (locId === "jk" && activeNormalizedState === "ladakh") {
      return true;
    }
    const canonical = resolveCanonicalStateFromSvg(locId, locName);
    return normalizeStateKey(canonical) === activeNormalizedState;
  };

  return (
    <div className="w-full bg-[#09130E] text-white rounded-3xl p-5 sm:p-7 border border-emerald-950/80 shadow-xl overflow-hidden relative">
      {/* Subtle Ambient Emerald Glow */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#00AA6C]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10 relative z-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-[#00AA6C] text-black flex items-center justify-center shadow-xs">
              <Compass className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold font-display tracking-tight text-white">
                {t("map.heading", "Interactive India Map Explorer")}
              </h3>
              <p className="text-xs text-neutral-400">
                {target === "trips"
                  ? t(
                      "map.subTrips",
                      "Click any state or pin on India's map to explore verified circuit tours."
                    )
                  : t(
                      "map.subCreators",
                      "Click any state or pin on India's map to discover verified creators & drone pilots."
                    )}
              </p>
            </div>
          </div>
        </div>

        {selectedState !== "All" && (
          <button
            type="button"
            onClick={() => {
              setCustomSelectedState(null);
              if (onSelectState) onSelectState("All");
            }}
            className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5 border border-white/10"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t("map.resetAll", "All India")} ({trState(selectedState, language)})
          </button>
        )}
      </div>

      {/* Quick Hub Pill Selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-3 border-b border-white/5 relative z-10">
        {INDIA_TRAVEL_HUBS.map((hub) => {
          const isSelected =
            !customSelectedState &&
            normalizeStateKey(activeHub.state) === normalizeStateKey(hub.state);
          return (
            <button
              key={hub.id}
              type="button"
              onClick={() => handleHubClick(hub)}
              className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#34E0A1] text-black shadow-xs"
                  : "bg-white/5 text-neutral-300 hover:bg-white/15 hover:text-white border border-white/10"
              }`}
            >
              {trState(hub.state, language).replace(/\s*\(UT\)/i, "")}
            </button>
          );
        })}
      </div>

      {/* Main Split Grid: Accurate Real India SVG Map (Left) + Preview Card (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 relative z-10 items-center">
        {/* Authentic SVG Map of India */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[490px] bg-[#0D1A14]/90 rounded-2xl border border-emerald-900/50 p-3 sm:p-5 shadow-inner">
            <svg
              viewBox={indiaMap.viewBox}
              role="img"
              aria-label="Interactive Map of India"
              className="w-full h-auto max-h-[470px] select-none drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
            >
              {/* All 36 States & Union Territories Polygons */}
              <g>
                {typedIndiaLocations.map((loc: SvgLocation) => {
                  const isActive = isSvgLocationActive(loc.id, loc.name);
                  const isHovered = hoveredLocation === loc.name;
                  return (
                    <path
                      key={loc.id}
                      d={loc.path}
                      onClick={() => handleSvgStateClick(loc.id, loc.name)}
                      onMouseEnter={() => setHoveredLocation(loc.name)}
                      onMouseLeave={() => setHoveredLocation(null)}
                      fill={
                        isActive
                          ? "#00AA6C"
                          : isHovered
                          ? "#234937"
                          : "#152820"
                      }
                      stroke={isActive ? "#6EE7B7" : "#2D4F3E"}
                      strokeWidth={isActive ? 1.6 : 0.85}
                      strokeLinejoin="round"
                      className="cursor-pointer transition-colors duration-200"
                    >
                      <title>{trState(resolveCanonicalStateFromSvg(loc.id, loc.name), language)}</title>
                    </path>
                  );
                })}
              </g>

              {/* Highlighted Interactive Hub Pins inside exact SVG coordinates */}
              <g>
                {INDIA_TRAVEL_HUBS.map((hub) => {
                  const isSelected =
                    !customSelectedState &&
                    normalizeStateKey(activePreview.state) ===
                      normalizeStateKey(hub.state);
                  return (
                    <g
                      key={hub.id}
                      transform={`translate(${hub.cx}, ${hub.cy})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleHubClick(hub);
                      }}
                      onMouseEnter={() => setHoveredLocation(hub.state)}
                      onMouseLeave={() => setHoveredLocation(null)}
                      className="cursor-pointer group"
                    >
                      {isSelected && (
                        <circle
                          r="16"
                          fill="#34E0A1"
                          opacity="0.28"
                          className="animate-ping"
                        />
                      )}
                      <circle
                        r={isSelected ? 8 : 5.5}
                        fill={isSelected ? "#34E0A1" : "#101B16"}
                        stroke={isSelected ? "#FFFFFF" : "#34E0A1"}
                        strokeWidth={isSelected ? 2.5 : 1.8}
                      />
                      {/* Clean Centered Label Pill */}
                      {(() => {
                        const pillW = Math.max(44, hub.shortLabel.length * 5.6 + 14);
                        const rectX =
                          hub.id === "ladakh"
                            ? 0
                            : hub.id === "kashmir"
                            ? -pillW
                            : -pillW / 2;
                        const textX =
                          hub.id === "ladakh"
                            ? pillW / 2
                            : hub.id === "kashmir"
                            ? -pillW / 2
                            : 0;
                        const offsetTransform =
                          hub.id === "ladakh"
                            ? "translate(12, 0)"
                            : hub.id === "kashmir"
                            ? "translate(-12, 0)"
                            : hub.id === "sikkim"
                            ? "translate(0, -17)"
                            : "translate(0, 17)";
                        return (
                          <g transform={offsetTransform}>
                            <rect
                              x={rectX}
                              y="-8.5"
                              width={pillW}
                              height="16"
                              rx="8"
                              fill={isSelected ? "#34E0A1" : "rgba(9, 19, 14, 0.9)"}
                              stroke={isSelected ? "#34E0A1" : "rgba(255,255,255,0.22)"}
                              strokeWidth="0.7"
                            />
                            <text
                              x={textX}
                              y="2.5"
                              textAnchor="middle"
                              fontSize="8.2"
                              fontWeight="800"
                              fill={isSelected ? "#04120B" : "#E5E7EB"}
                              style={{ pointerEvents: "none" }}
                            >
                              {hub.shortLabel}
                            </text>
                          </g>
                        );
                      })()}
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Bottom-left live hover / instruction pill */}
            <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-400 px-1">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                <MapPin className="w-3.5 h-3.5 text-[#34E0A1]" />
                {hoveredLocation
                  ? trState(canonicalizeIndianState(hoveredLocation), language)
                  : isHi
                  ? `सक्रिय: ${trState(activePreview.state, language)}`
                  : `Selected: ${activePreview.state}`}
              </span>
              <span className="hidden sm:inline text-neutral-500">
                {isHi ? "36 राज्य व UT इंटरैक्टिव मैप" : "36 States & UTs Interactive"}
              </span>
            </div>
          </div>
        </div>

        {/* Active Destination Detail Card */}
        <div className="lg:col-span-5">
          <div className="bg-[#101C16] rounded-2xl border border-white/10 overflow-hidden shadow-lg">
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src={activePreview.coverImage}
                alt={activePreview.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101C16] via-[#101C16]/35 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full bg-[#34E0A1] text-black font-extrabold text-[11px] shadow-xs">
                  {trState(activePreview.state, language)}
                </span>
              </div>
              <div className="absolute bottom-3 left-4 right-4">
                <h4 className="text-xl font-black text-white font-display">
                  {activePreview.name}
                </h4>
                <p className="text-xs text-neutral-300 font-medium line-clamp-1 mt-0.5">
                  {activePreview.tagline}
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* Highlights */}
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-400 block">
                  {t("map.topSpots", "Top Attractions & Photo Spots")}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activePreview.highlights.map((spot) => (
                    <span
                      key={spot}
                      className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] text-neutral-200 font-medium inline-flex items-center gap-1"
                    >
                      <Check className="w-3 h-3 text-[#34E0A1]" /> {spot}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-center">
                  <span className="text-lg font-black text-[#34E0A1] block">
                    {activePreview.tripsCount} {t("map.circuits", "Circuits")}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase">
                    {t("map.multiDayTours", "Multi-Day Tours")}
                  </span>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-center">
                  <span className="text-lg font-black text-white block">
                    {activePreview.creatorsCount} {t("map.pros", "Pros")}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-semibold uppercase">
                    {t("map.photoDrone", "Photographers & Drone")}
                  </span>
                </div>
              </div>

              {/* Explore CTA */}
              <button
                type="button"
                onClick={() => onSelectState && onSelectState(activePreview.state)}
                className="w-full py-3 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-white font-extrabold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                {t("map.explore", "Explore")}{" "}
                {trState(activePreview.state.replace(/\s*\(UT\)/i, ""), language)} (
                {target === "trips"
                  ? t("home.toursBadge", "Tours")
                  : t("nav.creators", "Creators")}
                ) →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
