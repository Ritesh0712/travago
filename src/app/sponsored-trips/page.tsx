"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Gift,
  MapPin,
  Plane,
  Sparkles,
  Utensils,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function SponsoredTripsPage() {
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const [sponsored, setSponsored] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSponsored = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/campaigns?sponsoredOnly=true", {
          cache: "no-store",
        });
        const data = await res.json();
        if (res.ok && Array.isArray(data.campaigns)) {
          setSponsored(data.campaigns);
        }
      } catch (err) {
        console.error("Failed to load sponsored trips:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSponsored();
  }, []);

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#FBFBFA] to-white border-b border-neutral-200/80 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-xs font-extrabold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5 text-[#00AA6C]" />
              {t("camp.sponsoredEyebrow", "Sponsored Travel • Luxury Stays • Barter Collabs")}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
              {t("camp.sponsoredHeading", "Sponsored Trips & Resort Collaborations")}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
              {t("camp.sponsoredSub", "Travel across India on all-inclusive creator sponsorships. Luxury heritage villas, trans-Himalayan expeditions, and boutique wellness stays looking for content partners.")}
            </p>
          </div>
        </div>
      </section>

      {/* Grid of Sponsored Trips */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 animate-fade-in-up">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-neutral-100 animate-pulse border border-neutral-200"
              />
            ))}
          </div>
        ) : sponsored.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#FAFAF8] border border-neutral-200 space-y-3">
            <Gift className="w-10 h-10 text-neutral-400 mx-auto" />
            <h3 className="font-bold text-black text-lg">
              No sponsored trips open currently
            </h3>
            <p className="text-xs text-neutral-500">
              New resort calls are posted weekly. Check out open commercial campaigns in the meantime.
            </p>
            <Link
              href="/campaigns"
              className="inline-block px-5 py-2.5 rounded-full bg-black text-white text-xs font-bold"
            >
              Browse All Campaigns →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sponsored.map((item) => (
              <article
                key={item.id}
                className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden card-interactive flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="p-5 pb-3 bg-gradient-to-br from-[#EAFBF4] to-[#F7FAF8] border-b border-emerald-100 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#00AA6C] text-white text-[11px] font-extrabold flex items-center gap-1 shadow-2xs">
                      <Gift className="w-3 h-3 text-[#34E0A1]" />
                      {item.isBarter ? (isHi ? "बार्टर स्टे" : "Barter Stay") : (isHi ? "पेड + स्टे शामिल" : "Paid + Stay Included")}
                    </span>
                    <span className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#00AA6C]" />
                      {item.destination}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <img
                        src={item.business.logo || "/images/avatar-default.svg"}
                        alt={item.business.companyName}
                        className="w-6 h-6 rounded-full object-cover border border-neutral-200"
                      />
                      <span className="text-xs font-bold text-neutral-600 truncate">
                        {item.business.companyName}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors line-clamp-2">
                      {item.title}
                    </h2>

                    <p className="text-xs text-neutral-600 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="p-3.5 rounded-2xl bg-[#F9F9F7] border border-neutral-100 text-neutral-800 text-xs font-semibold space-y-1">
                      <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-bold">
                        {isHi ? "हॉस्पिटैलिटी पैकेज:" : "Hospitality Package:"}
                      </p>
                      <p className="text-xs font-bold text-neutral-900">
                        {item.accommodationDetails || (isHi ? "मुफ्त डीलक्स रिसॉर्ट स्टे" : "Complimentary deluxe stay")}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-neutral-100 flex items-center justify-between gap-3 bg-neutral-50/70 group-hover:bg-white transition-colors">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-neutral-400 block">
                      {isHi ? "क्रिएटर मानदेय" : "Creator Stipend"}
                    </span>
                    <span className="text-base font-extrabold text-[#00AA6C]">
                      {item.isBarter ? (isHi ? "मुफ्त रहना व खाना" : "Free Stay & Food") : `₹${item.budget.toLocaleString("en-IN")}`}
                    </span>
                  </div>

                  <Link
                    href={`/campaigns/${item.id}`}
                    className="px-5 py-2.5 rounded-full bg-neutral-900 group-hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 btn-shimmer whitespace-nowrap group-hover:translate-x-0.5 shadow-2xs"
                  >
                    {isHi ? "विवरण देखें →" : "View Details →"}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
