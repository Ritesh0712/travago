"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, MapPin } from "lucide-react";
import { ORIGINAL_TRAVEL_GUIDES } from "@/lib/travel-guides";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORIES = [
  "All",
  "Pilgrimage & Yatra",
  "Road Trips",
  "Northeast & Nature",
  "Creator Playbook",
  "Packing & Safety",
] as const;

export function GuidesHubClient() {
  const { language } = useLanguage();
  const isHi = language === "hi";
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredGuides = useMemo(() => {
    if (selectedCategory === "All") return ORIGINAL_TRAVEL_GUIDES;
    return ORIGINAL_TRAVEL_GUIDES.filter((g) => g.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-white text-neutral-900 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#F4FBF8] to-white border-b border-neutral-200/80 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-xs font-extrabold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-[#00AA6C]" />
            {isHi ? "मूल भारतीय यात्रा गाइड्स व फील्ड नोट्स" : "Original India Travel Guides & Field Notes"}
          </span>

          <div className="max-w-3xl space-y-2.5">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#07241A]">
              {isHi
                ? "भारत यात्रा योजना, रूट और सुरक्षा गाइड्स"
                : "Practical Travel Planning Guides Across India"}
            </h1>
            <p className="text-sm sm:text-base text-[#355246] leading-relaxed">
              {isHi
                ? "केदारनाथ पंजीकरण, स्पीति वैली एक्लिमेटाइजेशन, मेघालय झरनों, लद्दाख परमिट और ड्रोन/फोटोग्राफी बुकिंग के लिए वास्तविक, शोध-आधारित गाइड्स।"
                : "In-depth, independently written guides covering Kedarnath registration, Spiti Valley road logistics, Meghalaya seasonal timing, Ladakh permits, smart packing, and hiring verified creators."}
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const hiMap: Record<string, string> = {
                All: "सभी गाइड्स",
                "Pilgrimage & Yatra": "तीर्थ व यात्रा",
                "Road Trips": "रोड ट्रिप",
                "Northeast & Nature": "पूर्वोत्तर व प्रकृति",
                "Creator Playbook": "क्रिएटर गाइड",
                "Packing & Safety": "पैकिंग व सुरक्षा",
              };
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all border cursor-pointer ${
                    active
                      ? "bg-[#002B11] text-[#34E0A1] border-[#002B11] shadow-xs"
                      : "bg-white text-neutral-700 border-neutral-200 hover:border-[#00AA6C] hover:text-[#006B43]"
                  }`}
                >
                  {isHi ? hiMap[cat] || cat : cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredGuides.map((guide) => (
            <article
              key={guide.slug}
              className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link href={`/guides/${guide.slug}`} className="block relative h-52 overflow-hidden bg-neutral-100">
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[#07241A] text-[11px] font-extrabold shadow-xs">
                    {isHi ? guide.categoryHi : guide.category}
                  </span>
                </Link>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-neutral-500">
                    <span className="inline-flex items-center gap-1 text-[#006B43]">
                      <MapPin className="w-3.5 h-3.5 text-[#00AA6C]" />
                      {isHi ? guide.regionHi : guide.region}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.readTime}
                    </span>
                  </div>

                  <Link href={`/guides/${guide.slug}`} className="block">
                    <h2 className="text-lg font-extrabold text-neutral-900 group-hover:text-[#006B43] transition-colors leading-snug">
                      {isHi ? guide.titleHi : guide.title}
                    </h2>
                  </Link>

                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-3">
                    {isHi ? guide.summaryHi : guide.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-neutral-100 bg-neutral-50/70 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-neutral-600 truncate">
                  <Calendar className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                  {isHi ? guide.bestSeasonHi : guide.bestSeason}
                </span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-[#006B43] hover:text-[#004F32] shrink-0"
                >
                  {isHi ? "पूरा पढ़ें" : "Read Guide"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
