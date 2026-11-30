"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Filter,
  Flame,
  Globe,
  MapPin,
  Megaphone,
  Plane,
  PlusCircle,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface CampaignItem {
  id: string;
  title: string;
  destination: string;
  state: string;
  description: string;
  categoryRequired: string;
  budget: number;
  travelStartDate?: string | null;
  travelEndDate?: string | null;
  deliverables: string;
  creatorsRequired: number;
  deadline: string;
  status: string;
  isSponsoredTrip: boolean;
  isBarter: boolean;
  accommodationDetails?: string | null;
  mealsIncluded: boolean;
  travelCovered: boolean;
  business: {
    id: string;
    companyName: string;
    brandType: string;
    logo: string;
    city: string;
    state: string;
    isVerified: boolean;
  };
  _count: {
    applications: number;
  };
}

function CampaignsContent() {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchCampaigns = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/campaigns", { cache: "no-store" });
        const data = await res.json();
        if (res.ok && Array.isArray(data.campaigns)) {
          setCampaigns(data.campaigns);
        }
      } catch (err) {
        console.error("Failed to load campaigns:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  const filteredCampaigns = campaigns.filter((c) => {
    if (categoryFilter !== "All" && !c.categoryRequired.includes(categoryFilter)) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        c.title.toLowerCase().includes(q) ||
        c.destination.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.business.companyName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#FBFBFA] to-white border-b border-neutral-200/80 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-xs font-extrabold uppercase tracking-wider">
              <Megaphone className="w-3.5 h-3.5 text-[#00AA6C]" />
              Brand Campaigns &amp; Paid Opportunities &bull; India
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
              Commercial Travel Campaigns
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
              Explore open campaigns published by luxury heritage hotels, tourism boards, and adventure operators. Submit your creative pitch and secure paid assignments.
            </p>
          </div>
        </div>
      </section>

      {/* Main Campaign List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6 animate-fade-in-up">
        {/* Filter Bar */}
        <div className="bg-white rounded-3xl border border-neutral-200/90 p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search campaigns, brands, destinations..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
            {["All", "Instagram Reel", "Photographer", "Filmmaker", "UGC"].map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-[#00AA6C] text-white shadow-sm"
                      : "bg-[#F9F9F7] text-neutral-700 hover:text-[#00AA6C] border border-neutral-200/80"
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        {/* Campaign Cards */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-44 rounded-2xl bg-neutral-100 animate-pulse border border-neutral-200"
              />
            ))}
          </div>
        ) : filteredCampaigns.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#FAFAF8] border border-neutral-200 space-y-3">
            <Briefcase className="w-10 h-10 text-neutral-400 mx-auto" />
            <h3 className="font-bold text-black text-lg">No open campaigns found</h3>
            <p className="text-xs text-neutral-500">
              Check back soon or adjust your category filter to discover new brand assignments.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCampaigns.map((camp) => (
              <article
                key={camp.id}
                className="group p-6 sm:p-7 rounded-3xl border border-neutral-200/90 bg-white card-interactive flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs"
              >
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-neutral-900 text-white text-xs font-extrabold shadow-2xs">
                      {camp.categoryRequired}
                    </span>
                    {camp.isSponsoredTrip && (
                      <span className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#006B43] text-xs font-bold border border-emerald-200 animate-pulse-glow">
                        Stay Included
                      </span>
                    )}
                    {camp.isBarter && (
                      <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60 text-xs font-bold">
                        Barter Collab
                      </span>
                    )}
                    <span className="text-xs text-neutral-500 font-semibold flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#00AA6C]" />
                      {camp.destination}, {camp.state}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors">
                    {camp.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                    {camp.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 pt-1">
                    <span className="flex items-center gap-1.5 font-bold text-neutral-900">
                      <Building2 className="w-4 h-4 text-[#00AA6C]" />
                      {camp.business.companyName}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1.5 text-neutral-700">
                      <strong>Deliverables:</strong> {camp.deliverables}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1 text-neutral-500">
                      <Clock className="w-3.5 h-3.5 text-rose-500" />
                      Deadline: {new Date(camp.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>
                  </div>
                </div>

                <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-neutral-100 shrink-0">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold block">
                      {camp.isBarter ? "Collaboration" : "Campaign Budget"}
                    </span>
                    <span className="text-xl sm:text-2xl font-black text-[#00AA6C]">
                      {camp.isBarter ? "All-Inclusive Stay" : `₹${camp.budget.toLocaleString("en-IN")}`}
                    </span>
                  </div>

                  <Link
                    href={`/campaigns/${camp.id}`}
                    className="px-6 py-2.5 rounded-full bg-neutral-900 group-hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 shadow-xs btn-shimmer whitespace-nowrap group-hover:translate-x-0.5"
                  >
                    View &amp; Apply &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Partner Section for Hotels, Resorts & Brand Publishers */}
        <div className="mt-16 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-neutral-800">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#34E0A1] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              Hotels, Resorts &amp; Tourism Brands
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Want to Hire Creators or Host Sponsored Trips?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Publish campaigns with your custom deliverables, budget, and travel dates. Receive verified creator proposals and release payment only after approving your deliverables.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/business/register"
              className="px-6 py-3 rounded-full bg-[#00AA6C] hover:bg-[#008A57] text-white text-xs sm:text-sm font-extrabold transition-all shadow-md hover:scale-105"
            >
              Post a Campaign &rarr;
            </Link>
            <Link
              href="/sponsored-trips"
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold transition-colors"
            >
              Sponsored Trips Hub
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CampaignsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="w-8 h-8 rounded-full border-2 border-black border-t-transparent animate-spin" />
        </div>
      }
    >
      <CampaignsContent />
    </Suspense>
  );
}
