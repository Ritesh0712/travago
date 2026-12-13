"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  UserCheck,
} from "lucide-react";
import {
  ORIGINAL_TRAVEL_GUIDES,
  type TravelGuideArticle,
} from "@/lib/travel-guides";
import { useLanguage } from "@/context/LanguageContext";

export function GuideDetailClient({ guide }: { guide: TravelGuideArticle }) {
  const { language } = useLanguage();
  const isHi = language === "hi";

  const related = ORIGINAL_TRAVEL_GUIDES.filter(
    (g) => g.slug !== guide.slug
  ).slice(0, 3);

  return (
    <div className="bg-white text-neutral-900 min-h-screen">
      {/* Article Header */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#F4FBF8] to-white border-b border-neutral-200/80 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006B43] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isHi ? "सभी ट्रैवल गाइड्स पर लौटें" : "Back to All Travel Guides"}
          </Link>

          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-[11px] font-extrabold uppercase tracking-wider">
              {isHi ? guide.categoryHi : guide.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#07241A] leading-tight">
              {isHi ? guide.titleHi : guide.title}
            </h1>
            <p className="text-sm sm:text-base text-[#355246] leading-relaxed">
              {isHi ? guide.summaryHi : guide.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-neutral-600 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-[#00AA6C]" />
              {guide.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#00AA6C]" />
              {isHi ? guide.regionHi : guide.region}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#00AA6C]" />
              {isHi ? guide.bestSeasonHi : guide.bestSeason}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#00AA6C]" />
              {guide.readTime} • {guide.updatedAt}
            </span>
          </div>
        </div>
      </section>

      {/* Cover Image & Quick Facts */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="rounded-3xl overflow-hidden border border-neutral-200 shadow-sm h-64 sm:h-96 bg-neutral-100">
          <img
            src={guide.coverImage}
            alt={guide.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Quick Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {guide.quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="bg-[#F9F9F7] rounded-2xl border border-neutral-200 p-4 space-y-1"
            >
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-500">
                {isHi ? fact.labelHi : fact.label}
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-[#07241A]">
                {isHi ? fact.valueHi : fact.value}
              </p>
            </div>
          ))}
        </div>

        {/* Long-form Sections */}
        <div className="space-y-7">
          {guide.sections.map((section) => (
            <article
              key={section.heading}
              className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-4 shadow-2xs"
            >
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#07241A]">
                {isHi ? section.headingHi : section.heading}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-neutral-700 leading-relaxed">
                {(isHi ? section.paragraphsHi : section.paragraphs).map(
                  (para, i) => (
                    <p key={i}>{para}</p>
                  )
                )}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-2 border-t border-neutral-100">
                  {(isHi && section.bulletsHi ? section.bulletsHi : section.bullets).map(
                    (bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    )
                  )}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Recommended CTA + Editorial Affiliate Disclosure Note */}
        <div className="bg-[#002B11] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#34E0A1]">
              {isHi ? "Travago के साथ योजना बनाएं" : "Plan With Travago India"}
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold">
              {isHi ? guide.recommendedCtaHi : guide.recommendedCta}
            </h3>
          </div>
          <Link
            href={guide.recommendedHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-white text-[#002B11] text-xs sm:text-sm font-extrabold transition-colors shrink-0"
          >
            {isHi ? "अभी देखें" : "Explore Now"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-[#F9F9F7] rounded-2xl border border-neutral-200 px-4 py-3 flex items-start gap-2.5 text-xs text-neutral-600">
          <Info className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
          <p>
            {isHi ? (
              <>
                संपादकीय व पारदर्शिता सूचना: हमारी पैकिंग या गियर सूचियों में कुछ बाहरी एफिलिएट लिंक हो सकते हैं।{" "}
                <Link href="/affiliate-disclosure" className="text-[#006B43] font-bold hover:underline">
                  एफिलिएट प्रकटीकरण पढ़ें
                </Link>
                ।
              </>
            ) : (
              <>
                Editorial Transparency: Travel advice is written independently for Indian conditions. Gear recommendations may reference outbound affiliate links—read our{" "}
                <Link href="/affiliate-disclosure" className="text-[#006B43] font-bold hover:underline">
                  Affiliate Disclosure
                </Link>
                .
              </>
            )}
          </p>
        </div>

        {/* Related Guides */}
        <div className="pt-6 border-t border-neutral-200 space-y-4">
          <h3 className="text-lg font-extrabold text-[#07241A]">
            {isHi ? "अन्य उपयोगी ट्रैवल गाइड्स" : "More India Travel Guides"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/guides/${item.slug}`}
                className="group bg-white rounded-2xl border border-neutral-200 p-4 space-y-2 hover:border-[#00AA6C] transition-colors"
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#006B43]">
                  {isHi ? item.regionHi : item.region}
                </span>
                <h4 className="text-sm font-extrabold text-neutral-900 group-hover:text-[#006B43] line-clamp-2">
                  {isHi ? item.titleHi : item.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
