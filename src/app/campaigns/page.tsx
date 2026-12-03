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
import { useLanguage } from "@/context/LanguageContext";
import { trCategory, trState } from "@/lib/translations";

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
  const { language, t } = useLanguage();
  const isHi = language === "hi";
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
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#FBFBFA] to-white border-b border-neutral-200/80 py-7 sm:py-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-xs font-extrabold uppercase tracking-wider">
                <Megaphone className="w-3.5 h-3.5 text-[#00AA6C]" />
                {t("camp.eyebrow", "Brand Campaigns & Paid Opportunities • India")}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#07241A] tracking-tight">
                {t("camp.pageHeading", "Commercial Travel Campaigns")}
              </h1>
              <p className="text-xs sm:text-sm text-[#355246] leading-relaxed max-w-2xl">
                {t("camp.pageSub", "Explore open campaigns published by luxury heritage hotels, tourism boards, and adventure operators. Submit your creative pitch and secure paid assignments.")}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "सक्रिय अभियान" : "Open Campaigns"}
                </p>
                <p className="text-lg font-black text-[#008F5A] mt-0.5">{campaigns.length} {isHi ? "अभियान" : "Live"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "स्पॉन्सर्ड स्टे" : "Sponsored Stays"}
                </p>
                <p className="text-lg font-black text-[#07241A] mt-0.5">
                  {campaigns.filter((c) => c.isSponsoredTrip).length} {isHi ? "ट्रिप्स" : "Trips"}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "पार्टनर्स" : "Partner Brands"}
                </p>
                <p className="text-xs font-extrabold text-[#006B43] mt-1">{isHi ? "सत्यापित होटल" : "Verified Properties"}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {isHi ? "भुगतान" : "Payout Mode"}
                </p>
                <p className="text-xs font-extrabold text-[#006B43] mt-1">100% Escrow</p>
              </div>
            </div>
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
              placeholder={isHi ? "अभियान, ब्रांड, गंतव्य खोजें..." : "Search campaigns, brands, destinations..."}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
            {[
              { key: "All", label: isHi ? "सभी" : "All" },
              { key: "Instagram Reel", label: isHi ? "इंस्टाग्राम रील" : "Instagram Reel" },
              { key: "Photographer", label: isHi ? "फोटोग्राफर" : "Photographer" },
              { key: "Filmmaker", label: isHi ? "फिल्ममेकर" : "Filmmaker" },
              { key: "UGC", label: isHi ? "UGC क्रिएटर" : "UGC" },
            ].map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategoryFilter(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  categoryFilter === cat.key
                    ? "bg-[#00AA6C] text-white shadow-sm"
                    : "bg-[#F9F9F7] text-neutral-700 hover:text-[#00AA6C] border border-neutral-200/80"
                }`}
              >
                {cat.label}
              </button>
            ))}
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
            <h3 className="font-bold text-black text-lg">
              {isHi ? "कोई सक्रिय अभियान नहीं मिला" : "No open campaigns found"}
            </h3>
            <p className="text-xs text-neutral-500">
              {isHi
                ? "नए ब्रांड असाइनमेंट देखने के लिए जल्द वापस आएं या श्रेणी फ़िल्टर बदलें।"
                : "Check back soon or adjust your category filter to discover new brand assignments."}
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
                      {trCategory(camp.categoryRequired, language)}
                    </span>
                    {camp.isSponsoredTrip && (
                      <span className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#006B43] text-xs font-bold border border-emerald-200 animate-pulse-glow">
                        {isHi ? "स्टे शामिल" : "Stay Included"}
                      </span>
                    )}
                    {camp.isBarter && (
                      <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60 text-xs font-bold">
                        {isHi ? "बार्टर कोलैब" : "Barter Collab"}
                      </span>
                    )}
                    <span className="text-xs text-neutral-500 font-semibold flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#00AA6C]" />
                      {camp.destination}, {trState(camp.state, language)}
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
                      <strong>{isHi ? "डिलिवरेबल्स:" : "Deliverables:"}</strong> {camp.deliverables}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1 text-neutral-500">
                      <Clock className="w-3.5 h-3.5 text-rose-500" />
                      {isHi ? "अंतिम तिथि:" : "Deadline:"} {new Date(camp.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>
                  </div>
                </div>

                <div className="flex md:flex-col items-center md:items-end justify-between md:justify-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-neutral-100 shrink-0">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold block">
                      {camp.isBarter ? (isHi ? "कोलैबोरेशन" : "Collaboration") : (isHi ? "अभियान बजट" : "Campaign Budget")}
                    </span>
                    <span className="text-xl sm:text-2xl font-black text-[#00AA6C]">
                      {camp.isBarter ? (isHi ? "ऑल-इंक्लूसिव स्टे" : "All-Inclusive Stay") : `₹${camp.budget.toLocaleString("en-IN")}`}
                    </span>
                  </div>

                  <Link
                    href={`/campaigns/${camp.id}`}
                    className="px-6 py-2.5 rounded-full bg-neutral-900 group-hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 shadow-xs btn-shimmer whitespace-nowrap group-hover:translate-x-0.5"
                  >
                    {t("camp.viewApply", "View & Apply")} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Partner Section */}
        <div className="mt-16 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-neutral-800">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#34E0A1] text-xs font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              {isHi ? "होटल, रिसॉर्ट व टूरिज्म ब्रांड्स" : "Hotels, Resorts & Tourism Brands"}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {isHi ? "क्या आप क्रिएटर्स हायर करना या स्पॉन्सर्ड ट्रिप्स होस्ट करना चाहते हैं?" : "Want to Hire Creators or Host Sponsored Trips?"}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {isHi
                ? "कस्टम डिलिवरेबल्स और बजट के साथ अभियान पब्लिश करें। सत्यापित क्रिएटर्स से प्रस्ताव पाएं और काम स्वीकृत होने पर ही भुगतान करें।"
                : "Publish campaigns with your custom deliverables, budget, and travel dates. Receive verified creator proposals and release payment only after approving your deliverables."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/business/register"
              className="px-6 py-3 rounded-full bg-[#00AA6C] hover:bg-[#008A57] text-white text-xs sm:text-sm font-extrabold transition-all shadow-md hover:scale-105"
            >
              {isHi ? "अभियान पोस्ट करें →" : "Post a Campaign →"}
            </Link>
            <Link
              href="/sponsored-trips"
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-bold transition-colors"
            >
              {t("home.sponsoredTrips", "Sponsored Trips Hub")}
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
