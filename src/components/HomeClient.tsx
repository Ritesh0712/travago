"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  Compass,
  Languages,
  MapPin,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { ORIGINAL_TRAVEL_GUIDES } from "@/lib/travel-guides";
import {
  INDIAN_LANGUAGES_LIST,
  INDIAN_STATES_DIRECTORY,
} from "@/lib/india-data";
import type { TopDestinationCard } from "@/lib/top-destinations";
import { CreatorCard, CreatorCardData } from "@/components/CreatorCard";
import { StarRatingDisplay } from "@/components/StarRating";
import { TripadvisorHeroSearch } from "@/components/TripadvisorHeroSearch";
import { HomeHeroSlider, HeroSlideData } from "@/components/HomeHeroSlider";
import { TripDayItem } from "@/lib/trips";
import { useLanguage } from "@/context/LanguageContext";
import { trCategory, trState } from "@/lib/translations";

export interface HomeTripCard {
  id: string;
  title: string;
  originCity: string;
  destination: string;
  state: string;
  durationDays: number;
  coverImage: string;
  summary: string;
  days: TripDayItem[];
  plannerName: string;
  plannerPhoto: string;
}

export interface HomeCampaignCard {
  id: string;
  title: string;
  destination: string;
  state: string;
  description: string;
  categoryRequired: string;
  budget: number;
  deliverables: string;
  isSponsoredTrip: boolean;
}

export interface HomeReviewCard {
  id: string;
  rating: number;
  comment: string;
  userName: string;
  creatorName: string;
  creatorCity: string;
}

export interface HomeProductCard {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  affiliateLink: string;
  category: string;
}

interface HomeClientProps {
  heroSlides: HeroSlideData[];
  approvedTrips: HomeTripCard[];
  approvedTripsCount: number;
  featuredCreators: CreatorCardData[];
  totalCreatorsCount: number;
  stateCreatorCounts: Record<string, number>;
  topDestinations?: TopDestinationCard[];
  topDestinationsMode?: "auto" | "manual";
  commissionRate?: number;
  creatorEarningsRate?: number;
  featuredCampaigns: HomeCampaignCard[];
  recentReviews: HomeReviewCard[];
  featuredProducts: HomeProductCard[];
}

export function HomeClient({
  heroSlides,
  approvedTrips,
  approvedTripsCount,
  featuredCreators,
  totalCreatorsCount,
  stateCreatorCounts,
  topDestinations,
  commissionRate = 10,
  creatorEarningsRate = 90,
  featuredCampaigns,
  recentReviews,
  featuredProducts,
}: HomeClientProps) {
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. HERO SLIDER SECTION */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 sm:pt-4">
        <HomeHeroSlider initialSlides={heroSlides} />
      </section>

      {/* 2. DISCOVER SEARCH & QUICK NAVIGATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5 animate-fade-in-up">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#07241A] tracking-tight font-display">
            {t("hero.headingPrefix", "Where to next in")}{" "}
            <span className="text-gradient-emerald font-black">
              {t("hero.headingHighlight", "India?")}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#355246] font-medium max-w-xl mx-auto">
            {t(
              "hero.headingSub",
              "Hire verified travel creators, book curated yatra circuits, or explore brand campaigns."
            )}
          </p>
        </div>

        <TripadvisorHeroSearch popularDestinations={topDestinations} />

        {/* Clean Quick-Access Navigation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-4xl mx-auto pt-1">
          <Link
            href="/trips"
            className="group bg-white hover:bg-[#EAFBF4]/60 border border-neutral-200/90 hover:border-[#00AA6C]/40 rounded-2xl p-3.5 transition-all flex items-center gap-3 shadow-2xs"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 group-hover:bg-[#00AA6C] text-[#006B43] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <Calendar className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-neutral-900 group-hover:text-[#004F32] transition-colors truncate">
                  {t("home.cardTrips", "Trips & Yatras")}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-[#006B43] border border-emerald-200/70 whitespace-nowrap shrink-0">
                  {approvedTripsCount} {t("home.toursBadge", "Tours")}
                </span>
              </div>
              <p className="text-xs text-neutral-500 truncate mt-0.5">
                {t("home.cardTripsSub", "Kedarnath, Spiti, Kerala circuits")}
              </p>
            </div>
          </Link>

          <Link
            href="/creators"
            className="group bg-white hover:bg-[#EAFBF4]/60 border border-neutral-200/90 hover:border-[#00AA6C]/40 rounded-2xl p-3.5 transition-all flex items-center gap-3 shadow-2xs"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 group-hover:bg-[#00AA6C] text-[#006B43] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <Camera className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-neutral-900 group-hover:text-[#004F32] transition-colors truncate">
                  {t("home.cardCreators", "Travel Creators")}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-[#006B43] border border-emerald-200/70 whitespace-nowrap shrink-0">
                  {totalCreatorsCount} {t("home.verifiedBadge", "Verified")}
                </span>
              </div>
              <p className="text-xs text-neutral-500 truncate mt-0.5">
                {t("home.cardCreatorsSub", "Photographers, reels & drone videographers")}
              </p>
            </div>
          </Link>

          <Link
            href="/shop"
            className="group bg-white hover:bg-[#EAFBF4]/60 border border-neutral-200/90 hover:border-[#00AA6C]/40 rounded-2xl p-3.5 transition-all flex items-center gap-3 shadow-2xs"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 group-hover:bg-[#00AA6C] text-[#006B43] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <ShoppingBag className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-neutral-900 group-hover:text-[#004F32] transition-colors truncate">
                  {t("home.cardShop", "Travel Shop")}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-[#006B43] border border-emerald-200/70 whitespace-nowrap shrink-0">
                  {t("home.gearBadge", "Gear")}
                </span>
              </div>
              <p className="text-xs text-neutral-500 truncate mt-0.5">
                {t("home.cardShopSub", "Field-tested trekking essentials")}
              </p>
            </div>
          </Link>
        </div>

        {/* Minimal Single-Line Trust Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#2C473C] pt-1">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#34E0A1] shadow-[0_0_8px_#34E0A1]" />
            36 {t("home.statStates", "States & UTs Covered")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#34E0A1] shadow-[0_0_8px_#34E0A1]" />
            100% {t("home.statPortfolios", "Verified Portfolios")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#34E0A1] shadow-[0_0_8px_#34E0A1]" />
            {isHi ? "एस्क्रो सुरक्षा" : "Escrow"} · {t("home.statEscrow", "Travago Pay Protection")}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2 h-2 rounded-full bg-[#34E0A1] shadow-[0_0_8px_#34E0A1]" />
            {commissionRate}% {t("home.statFee", "Fair Platform Fee")}
          </span>
        </div>
      </section>

      {/* 3. MULTI-DAY TRIPS & YATRAS */}
      {approvedTrips.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-neutral-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" />
                {t("home.tripsEyebrow", "Admin Verified Multi-Day Itineraries")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight">
                {t("home.tripsHeading", "Curated Multi-Day Trips & Yatras")}
              </h2>
              <p className="text-xs sm:text-sm text-[#3E574D] mt-1">
                {t(
                  "home.tripsDesc",
                  "Complete routes with daily photos, stays, meals, and transport inspected by our moderation team."
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 self-start sm:self-auto">
              <Link
                href="/trips"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                {t("home.exploreAllTrips", "Explore all trips")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {approvedTrips.map((trip) => (
              <Link
                key={trip.id}
                href={`/trips/${trip.id}`}
                className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden card-interactive flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="relative h-44 sm:h-52 overflow-hidden bg-neutral-100">
                    <img
                      src={trip.coverImage}
                      alt={trip.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1.5 border border-white/10 shadow-xs">
                      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#34E0A1]" />
                      {trip.durationDays} {t("trips.days", "Days")}
                    </span>
                    <span className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-3 py-1 rounded-full bg-[#34E0A1] text-black text-[11px] sm:text-xs font-black shadow-xs">
                      {trState(trip.state, language)}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 space-y-2.5">
                    <p className="text-[11px] sm:text-xs font-extrabold text-[#00AA6C] uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {trip.originCity} → {trip.destination}
                    </p>
                    <h3 className="text-base sm:text-lg font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors line-clamp-2">
                      {trip.title}
                    </h3>
                    <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                      {trip.summary}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {trip.days.slice(0, 5).map((d) => (
                        <span
                          key={d.day}
                          className="px-2.5 py-0.5 rounded-full bg-[#F2F1EC] group-hover:bg-[#EAFBF4] text-[10px] font-bold text-neutral-700 transition-colors"
                        >
                          {t("trips.dayWord", "Day")} {d.day}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-t border-neutral-100 flex items-center justify-between bg-neutral-50/70 group-hover:bg-white transition-colors">
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={trip.plannerPhoto || "/images/avatar-default.svg"}
                      alt={trip.plannerName}
                      className="w-6 h-6 rounded-full object-cover border border-neutral-200 shrink-0"
                    />
                    <p className="text-xs text-neutral-700 font-bold truncate">
                      {isHi ? `आयोजक: ${trip.plannerName}` : `By ${trip.plannerName}`}
                    </p>
                  </div>
                  <span className="px-4 py-1.5 rounded-full bg-neutral-900 group-hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 whitespace-nowrap btn-shimmer group-hover:translate-x-0.5">
                    {t("home.viewPlan", "View Plan")} →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-neutral-500 flex flex-wrap items-center gap-1.5">
            <span>
              {isHi
                ? "पारदर्शिता सूचना: उपरोक्त कुछ गियर लिंक एफिलिएट लिंक हैं।"
                : "Transparency Note: Outbound gear links above may be affiliate links at no extra cost to you."}
            </span>
            <Link
              href="/affiliate-disclosure"
              className="text-[#006B43] font-bold hover:underline"
            >
              {isHi ? "एफिलिएट प्रकटीकरण पढ़ें →" : "Read Affiliate Disclosure →"}
            </Link>
          </p>
        </section>
      )}

      {/* 9B. ORIGINAL INDIA TRAVEL GUIDES & FIELD NOTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-neutral-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#00AA6C]" />
              {isHi ? "मूल यात्रा गाइड्स व फील्ड नोट्स" : "Original Travel Guides & Field Notes"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight mt-1.5">
              {isHi
                ? "स्मार्ट भारत यात्रा योजना और रूट गाइड्स"
                : "Plan Smarter Across India with Our Original Travel Guides"}
            </h2>
            <p className="text-xs sm:text-sm text-[#3E574D] mt-1 leading-relaxed">
              {isHi
                ? "केदारनाथ यात्रा पंजीकरण, स्पीति रोड ट्रिप सुरक्षा, मेघालय झरनों के सही महीने और ड्रोन/फोटोग्राफी बुकिंग टिप्स पढ़ें।"
                : "Practical field guides written for Indian conditions—covering pilgrimage permits, high-altitude acclimatization, seasonal waterfalls, and safe creator bookings."}
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-black text-[#34E0A1] text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0"
          >
            {isHi ? "सभी गाइड्स पढ़ें" : "All Travel Guides"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ORIGINAL_TRAVEL_GUIDES.slice(0, 3).map((guide) => (
            <article
              key={guide.slug}
              className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="block relative h-44 overflow-hidden bg-neutral-100"
                >
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#07241A] text-[10px] font-extrabold shadow-xs">
                    {isHi ? guide.categoryHi : guide.category}
                  </span>
                </Link>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-neutral-500">
                    <span className="inline-flex items-center gap-1 text-[#006B43]">
                      <MapPin className="w-3 h-3 text-[#00AA6C]" />
                      {isHi ? guide.regionHi : guide.region}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {guide.readTime}
                    </span>
                  </div>
                  <Link href={`/guides/${guide.slug}`} className="block">
                    <h3 className="text-base font-extrabold text-neutral-900 group-hover:text-[#006B43] transition-colors leading-snug line-clamp-2">
                      {isHi ? guide.titleHi : guide.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                    {isHi ? guide.summaryHi : guide.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-neutral-100 bg-neutral-50/70 flex items-center justify-between text-xs font-extrabold">
                <span className="text-neutral-500 font-semibold truncate">
                  {isHi ? guide.bestSeasonHi : guide.bestSeason}
                </span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-[#006B43] hover:text-[#004F32] inline-flex items-center gap-1 shrink-0"
                >
                  {isHi ? "पढ़ें" : "Read"} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. FEATURED TRAVEL CREATORS MARKETPLACE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-neutral-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
              <Camera className="w-3.5 h-3.5 text-[#00AA6C]" />
              {t("home.creatorsEyebrow", "Verified Portfolio Specialists")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight">
              {t("home.creatorsHeading", "Featured Travel Creators & Photographers")}
            </h2>
            <p className="text-xs sm:text-sm text-[#3E574D] mt-1">
              {t(
                "home.creatorsDesc",
                "Hire vetted photographers, 4K drone videographers, and Instagram reel creators for personal trips and brand shoots."
              )}
            </p>
          </div>
          <Link
            href="/creators"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            {t("home.exploreAllCreatorsPrefix", "Explore all")} {totalCreatorsCount}{" "}
            {t("home.creatorsWord", "creators")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {featuredCreators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      </section>

      {/* 5. BRAND CAMPAIGNS & SPONSORED TRIPS SPOTLIGHT */}
      {featuredCampaigns.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-neutral-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#00AA6C]" />
                {t("home.campEyebrow", "Brand Collaborations & Stays")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight">
                {t("home.campHeading", "Active Brand Campaigns & Sponsored Trips")}
              </h2>
              <p className="text-xs sm:text-sm text-[#3E574D] mt-1">
                {t(
                  "home.campDesc",
                  "Hotels, resorts, and tourism boards hiring creators with paid compensation and complimentary stays."
                )}
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <Link
                href="/sponsored-trips"
                className="px-4 py-2 rounded-full border border-neutral-300 hover:border-black text-xs font-bold transition-colors"
              >
                {t("home.sponsoredTrips", "Sponsored Trips")}
              </Link>
              <Link
                href="/campaigns"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                {t("home.browseCampaigns", "Browse All Campaigns")}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCampaigns.map((camp) => (
              <div
                key={camp.id}
                className="bg-white rounded-3xl border border-neutral-200/90 p-6 card-interactive flex flex-col justify-between space-y-4 shadow-xs"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#006B43] text-xs font-extrabold border border-emerald-200/50">
                      {trCategory(camp.categoryRequired, language)}
                    </span>
                    {camp.isSponsoredTrip && (
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200/60 text-[10px] font-extrabold uppercase tracking-wider">
                        {t("home.sponsoredStay", "Sponsored Stay")}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors line-clamp-2">
                    {camp.title}
                  </h3>

                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {camp.description}
                  </p>

                  <div className="p-3.5 rounded-2xl bg-[#F9F9F7] border border-neutral-100 text-xs space-y-1.5">
                    <p className="text-neutral-500 font-medium">
                      {isHi ? "स्थान:" : "Location:"}{" "}
                      <strong className="text-neutral-900 font-bold">
                        {camp.destination}, {trState(camp.state, language)}
                      </strong>
                    </p>
                    <p className="text-neutral-500 font-medium">
                      {isHi ? "डिलिवरेबल्स:" : "Deliverables:"}{" "}
                      <strong className="text-neutral-900 font-bold">{camp.deliverables}</strong>
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold block">
                      {t("home.budgetFee", "Budget / Fee")}
                    </span>
                    <p className="text-lg font-extrabold text-[#00AA6C]">
                      ₹{camp.budget.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <Link
                    href={`/campaigns/${camp.id}`}
                    className="px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 btn-shimmer hover:translate-x-0.5 shadow-2xs"
                  >
                    {t("home.pitchProposal", "Pitch Proposal")} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-neutral-500 flex flex-wrap items-center gap-1.5">
            <span>
              {isHi
                ? "पारदर्शिता सूचना: उपरोक्त कुछ गियर लिंक एफिलिएट लिंक हैं।"
                : "Transparency Note: Outbound gear links above may be affiliate links at no extra cost to you."}
            </span>
            <Link
              href="/affiliate-disclosure"
              className="text-[#006B43] font-bold hover:underline"
            >
              {isHi ? "एफिलिएट प्रकटीकरण पढ़ें →" : "Read Affiliate Disclosure →"}
            </Link>
          </p>
        </section>
      )}

      {/* 9B. ORIGINAL INDIA TRAVEL GUIDES & FIELD NOTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-neutral-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#00AA6C]" />
              {isHi ? "मूल यात्रा गाइड्स व फील्ड नोट्स" : "Original Travel Guides & Field Notes"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight mt-1.5">
              {isHi
                ? "स्मार्ट भारत यात्रा योजना और रूट गाइड्स"
                : "Plan Smarter Across India with Our Original Travel Guides"}
            </h2>
            <p className="text-xs sm:text-sm text-[#3E574D] mt-1 leading-relaxed">
              {isHi
                ? "केदारनाथ यात्रा पंजीकरण, स्पीति रोड ट्रिप सुरक्षा, मेघालय झरनों के सही महीने और ड्रोन/फोटोग्राफी बुकिंग टिप्स पढ़ें।"
                : "Practical field guides written for Indian conditions—covering pilgrimage permits, high-altitude acclimatization, seasonal waterfalls, and safe creator bookings."}
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-black text-[#34E0A1] text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0"
          >
            {isHi ? "सभी गाइड्स पढ़ें" : "All Travel Guides"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ORIGINAL_TRAVEL_GUIDES.slice(0, 3).map((guide) => (
            <article
              key={guide.slug}
              className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="block relative h-44 overflow-hidden bg-neutral-100"
                >
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#07241A] text-[10px] font-extrabold shadow-xs">
                    {isHi ? guide.categoryHi : guide.category}
                  </span>
                </Link>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-neutral-500">
                    <span className="inline-flex items-center gap-1 text-[#006B43]">
                      <MapPin className="w-3 h-3 text-[#00AA6C]" />
                      {isHi ? guide.regionHi : guide.region}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {guide.readTime}
                    </span>
                  </div>
                  <Link href={`/guides/${guide.slug}`} className="block">
                    <h3 className="text-base font-extrabold text-neutral-900 group-hover:text-[#006B43] transition-colors leading-snug line-clamp-2">
                      {isHi ? guide.titleHi : guide.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                    {isHi ? guide.summaryHi : guide.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-neutral-100 bg-neutral-50/70 flex items-center justify-between text-xs font-extrabold">
                <span className="text-neutral-500 font-semibold truncate">
                  {isHi ? guide.bestSeasonHi : guide.bestSeason}
                </span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-[#006B43] hover:text-[#004F32] inline-flex items-center gap-1 shrink-0"
                >
                  {isHi ? "पढ़ें" : "Read"} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. ICONIC STATES & CIRCUITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-neutral-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider">
              {t("home.statesEyebrow", "Discover India")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight mt-1">
              {t("home.statesHeading", "Explore Indian States & Circuits")}
            </h2>
            <p className="text-xs sm:text-sm text-[#3E574D] mt-1">
              {t(
                "home.statesDesc",
                "Select a state to find verified creators, seasonal weather, and top circuits."
              )}
            </p>
          </div>
          <Link
            href="/creators"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-300 hover:border-black text-xs sm:text-sm font-bold text-black transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            {t("home.allDestinations", "All Destinations")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
          {(topDestinations && topDestinations.length > 0
            ? topDestinations
            : INDIAN_STATES_DIRECTORY
          ).map((item) => {
            const liveCount =
              "creatorsCount" in item
                ? Number(item.creatorsCount)
                : stateCreatorCounts[item.state] ||
                  stateCreatorCounts[`${item.state} (UT)`] ||
                  0;
            const tripsCount =
              "tripsCount" in item ? Number(item.tripsCount) : 0;
            return (
              <Link
                key={item.state}
                href={`/creators?state=${encodeURIComponent(item.state)}`}
                className="group bg-white rounded-xl sm:rounded-2xl border border-neutral-200 overflow-hidden hover:border-neutral-400 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-neutral-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.state}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 rounded-full bg-white/95 text-black text-[10px] sm:text-[11px] font-bold">
                      {item.region}
                    </span>
                    <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 flex items-end justify-between text-white gap-2">
                      <h3 className="text-sm sm:text-lg font-extrabold leading-tight">
                        {trState(item.state, language)}
                      </h3>
                      <span className="text-[10px] sm:text-xs font-bold text-[#34E0A1] shrink-0 text-right">
                        {liveCount}{" "}
                        {isHi
                          ? "क्रिएटर्स"
                          : liveCount === 1
                          ? "Creator"
                          : "Creators"}
                        {tripsCount > 0 && (
                          <span className="block text-[9px] text-white/85 font-semibold">
                            {tripsCount} {isHi ? "टूर" : tripsCount === 1 ? "Trip" : "Trips"}
                          </span>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-4 space-y-0.5 sm:space-y-1">
                    <p className="text-[11px] sm:text-xs font-bold text-black truncate">
                      {item.hubs}
                    </p>
                    <p className="text-[10px] sm:text-xs text-neutral-600 line-clamp-1 sm:line-clamp-2 min-h-0 sm:min-h-[2rem]">
                      {item.highlight}
                    </p>
                  </div>
                </div>

                <div className="px-2.5 py-2 sm:px-4 sm:py-2.5 border-t border-neutral-100 flex items-center justify-between text-[10px] sm:text-xs">
                  <span className="text-neutral-500 truncate">
                    {t("home.bestSeason", "Best:")}{" "}
                    <strong className="text-black">{item.bestSeason}</strong>
                  </span>
                  <span className="font-bold text-[#006B43] group-hover:underline shrink-0 ml-1">
                    {t("home.viewArrow", "View")} →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. REGIONAL LANGUAGES STRIP */}
      <section className="bg-[#F2F1EC] py-12 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-lg">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#006B43] inline-flex items-center gap-1.5">
                <Languages className="w-4 h-4" />
                {t("home.langEyebrow", "Multilingual Marketplace")}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-black">
                {t("home.langHeading", "Collaborate in your preferred Indian language")}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600">
                {t(
                  "home.langDesc",
                  "Connect with creators fluent in Hindi, English, Marathi, Tamil, Bengali, Malayalam, and regional dialects."
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end">
              {INDIAN_LANGUAGES_LIST.slice(0, 14).map((lang) => (
                <Link
                  key={lang}
                  href={`/creators?language=${encodeURIComponent(lang)}`}
                  className="px-3.5 py-1.5 rounded-full bg-[#F2F1EC] hover:bg-black hover:text-white border border-neutral-200 text-xs font-bold text-black transition-colors whitespace-nowrap"
                >
                  {lang}
                </Link>
              ))}
              <Link
                href="/creators"
                className="px-3.5 py-1.5 rounded-full bg-[#34E0A1] text-black text-xs font-extrabold hover:bg-[#22CE8E] transition-colors"
              >
                {t("home.viewAllLangs", `+ View all ${INDIAN_LANGUAGES_LIST.length} languages`)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. VERIFIED TRAVELER & CLIENT REVIEWS */}
      {recentReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#006B43]">
                {t("home.revEyebrow", "Verified Deliverables")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mt-0.5">
                {t("home.revHeading", "Client Testimonials & Reviews")}
              </h2>
            </div>
            <Link
              href="/creators"
              className="text-xs sm:text-sm font-bold text-[#006B43] hover:underline"
            >
              {t("home.hireVerifiedCreator", "Hire a verified creator")} →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <StarRatingDisplay rating={rev.rating} size="sm" />
                    <span className="text-[11px] text-neutral-400 font-medium">
                      {t("home.verifiedAssignment", "Verified Assignment")}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 italic leading-relaxed line-clamp-4">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-black">{rev.userName}</span>
                  <span className="text-neutral-500">
                    {isHi ? "क्रिएटर:" : "Creator:"}{" "}
                    <strong className="text-black">{rev.creatorName}</strong> ({rev.creatorCity})
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-neutral-500 flex flex-wrap items-center gap-1.5">
            <span>
              {isHi
                ? "पारदर्शिता सूचना: उपरोक्त कुछ गियर लिंक एफिलिएट लिंक हैं।"
                : "Transparency Note: Outbound gear links above may be affiliate links at no extra cost to you."}
            </span>
            <Link
              href="/affiliate-disclosure"
              className="text-[#006B43] font-bold hover:underline"
            >
              {isHi ? "एफिलिएट प्रकटीकरण पढ़ें →" : "Read Affiliate Disclosure →"}
            </Link>
          </p>
        </section>
      )}

      {/* 9B. ORIGINAL INDIA TRAVEL GUIDES & FIELD NOTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-neutral-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#00AA6C]" />
              {isHi ? "मूल यात्रा गाइड्स व फील्ड नोट्स" : "Original Travel Guides & Field Notes"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight mt-1.5">
              {isHi
                ? "स्मार्ट भारत यात्रा योजना और रूट गाइड्स"
                : "Plan Smarter Across India with Our Original Travel Guides"}
            </h2>
            <p className="text-xs sm:text-sm text-[#3E574D] mt-1 leading-relaxed">
              {isHi
                ? "केदारनाथ यात्रा पंजीकरण, स्पीति रोड ट्रिप सुरक्षा, मेघालय झरनों के सही महीने और ड्रोन/फोटोग्राफी बुकिंग टिप्स पढ़ें।"
                : "Practical field guides written for Indian conditions—covering pilgrimage permits, high-altitude acclimatization, seasonal waterfalls, and safe creator bookings."}
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-black text-[#34E0A1] text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0"
          >
            {isHi ? "सभी गाइड्स पढ़ें" : "All Travel Guides"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ORIGINAL_TRAVEL_GUIDES.slice(0, 3).map((guide) => (
            <article
              key={guide.slug}
              className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="block relative h-44 overflow-hidden bg-neutral-100"
                >
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#07241A] text-[10px] font-extrabold shadow-xs">
                    {isHi ? guide.categoryHi : guide.category}
                  </span>
                </Link>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-neutral-500">
                    <span className="inline-flex items-center gap-1 text-[#006B43]">
                      <MapPin className="w-3 h-3 text-[#00AA6C]" />
                      {isHi ? guide.regionHi : guide.region}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {guide.readTime}
                    </span>
                  </div>
                  <Link href={`/guides/${guide.slug}`} className="block">
                    <h3 className="text-base font-extrabold text-neutral-900 group-hover:text-[#006B43] transition-colors leading-snug line-clamp-2">
                      {isHi ? guide.titleHi : guide.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                    {isHi ? guide.summaryHi : guide.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-neutral-100 bg-neutral-50/70 flex items-center justify-between text-xs font-extrabold">
                <span className="text-neutral-500 font-semibold truncate">
                  {isHi ? guide.bestSeasonHi : guide.bestSeason}
                </span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-[#006B43] hover:text-[#004F32] inline-flex items-center gap-1 shrink-0"
                >
                  {isHi ? "पढ़ें" : "Read"} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 9. TRAVEL GEAR ESSENTIALS */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider">
                {t("home.gearEyebrow", "India Travel Gear")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight mt-1">
                {t("home.gearHeading", "Top Essentials for Your Journey")}
              </h2>
              <p className="text-xs sm:text-sm text-[#3E574D] mt-1">
                {t(
                  "home.gearDesc",
                  "Field-tested gear curated for mountain treks, rail journeys, and domestic travel."
                )}
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              {t("home.visitShop", "Visit Travel Shop")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-neutral-200 overflow-hidden p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="h-40 bg-[#F2F1EC] rounded-xl overflow-hidden flex items-center justify-center p-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#EAFBF4] text-[#004F32]">
                      {trCategory(p.category, language)}
                    </span>
                    <h3 className="text-sm font-extrabold text-black mt-1 line-clamp-1">
                      {p.name}
                    </h3>
                    <p className="text-xs text-neutral-600 line-clamp-2 mt-1">
                      {p.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      {t("shop.approxPrice", "Approx. Price")}
                    </span>
                    <span className="text-sm font-black text-black">
                      ₹{p.price ? p.price.toLocaleString("en-IN") : "999"}
                    </span>
                  </div>
                  <a
                    href={p.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-full bg-black hover:bg-[#34E0A1] text-white hover:text-black text-xs font-bold transition-colors"
                  >
                    {t("home.viewGear", "View Gear")} →
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-neutral-500 flex flex-wrap items-center gap-1.5">
            <span>
              {isHi
                ? "पारदर्शिता सूचना: उपरोक्त कुछ गियर लिंक एफिलिएट लिंक हैं।"
                : "Transparency Note: Outbound gear links above may be affiliate links at no extra cost to you."}
            </span>
            <Link
              href="/affiliate-disclosure"
              className="text-[#006B43] font-bold hover:underline"
            >
              {isHi ? "एफिलिएट प्रकटीकरण पढ़ें →" : "Read Affiliate Disclosure →"}
            </Link>
          </p>
        </section>
      )}

      {/* 9B. ORIGINAL INDIA TRAVEL GUIDES & FIELD NOTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-neutral-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full badge-neon text-[11px] font-extrabold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#00AA6C]" />
              {isHi ? "मूल यात्रा गाइड्स व फील्ड नोट्स" : "Original Travel Guides & Field Notes"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07241A] tracking-tight mt-1.5">
              {isHi
                ? "स्मार्ट भारत यात्रा योजना और रूट गाइड्स"
                : "Plan Smarter Across India with Our Original Travel Guides"}
            </h2>
            <p className="text-xs sm:text-sm text-[#3E574D] mt-1 leading-relaxed">
              {isHi
                ? "केदारनाथ यात्रा पंजीकरण, स्पीति रोड ट्रिप सुरक्षा, मेघालय झरनों के सही महीने और ड्रोन/फोटोग्राफी बुकिंग टिप्स पढ़ें।"
                : "Practical field guides written for Indian conditions—covering pilgrimage permits, high-altitude acclimatization, seasonal waterfalls, and safe creator bookings."}
            </p>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-black text-[#34E0A1] text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0"
          >
            {isHi ? "सभी गाइड्स पढ़ें" : "All Travel Guides"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ORIGINAL_TRAVEL_GUIDES.slice(0, 3).map((guide) => (
            <article
              key={guide.slug}
              className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="block relative h-44 overflow-hidden bg-neutral-100"
                >
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#07241A] text-[10px] font-extrabold shadow-xs">
                    {isHi ? guide.categoryHi : guide.category}
                  </span>
                </Link>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-neutral-500">
                    <span className="inline-flex items-center gap-1 text-[#006B43]">
                      <MapPin className="w-3 h-3 text-[#00AA6C]" />
                      {isHi ? guide.regionHi : guide.region}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {guide.readTime}
                    </span>
                  </div>
                  <Link href={`/guides/${guide.slug}`} className="block">
                    <h3 className="text-base font-extrabold text-neutral-900 group-hover:text-[#006B43] transition-colors leading-snug line-clamp-2">
                      {isHi ? guide.titleHi : guide.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-neutral-600 leading-relaxed line-clamp-3">
                    {isHi ? guide.summaryHi : guide.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-neutral-100 bg-neutral-50/70 flex items-center justify-between text-xs font-extrabold">
                <span className="text-neutral-500 font-semibold truncate">
                  {isHi ? guide.bestSeasonHi : guide.bestSeason}
                </span>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="text-[#006B43] hover:text-[#004F32] inline-flex items-center gap-1 shrink-0"
                >
                  {isHi ? "पढ़ें" : "Read"} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. PARTNER WITH TRAVAGO */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-white to-[#F0FAF5] border-t border-neutral-200/90 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full badge-neon text-xs font-extrabold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
              {t("home.partnerEyebrow", "Government & Portfolio Verified Network")}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#07241A] tracking-tight">
              {t("home.partnerHeading", "Partner with Travago India")}
            </h2>
            <p className="text-xs sm:text-base text-[#355246] mt-2 max-w-2xl mx-auto leading-relaxed">
              {t(
                "home.partnerDesc",
                "All regular signups register as Travellers. To monetize your travel media, hire vetted creators, or publish packaged tours, join our verified partner ecosystem."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {/* Card 1: Creator */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAFBF4] text-[#006B43] flex items-center justify-center border border-emerald-100 shadow-2xs">
                    <Camera className="w-6 h-6 text-[#00AA6C]" />
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-emerald-50 text-[#006B43] border border-emerald-200/60">
                    {isHi ? "तुरंत सेटअप" : "Instant Setup"}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-neutral-900 group-hover:text-[#006B43] transition-colors">
                    {t("home.joinCreatorTitle", "Join as Travel Creator")}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    {t("home.joinCreatorDesc")}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-neutral-100 text-xs sm:text-sm text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                    <span>
                      {isHi ? (
                        <>बुकिंग कमाई का <strong>{creatorEarningsRate}% हिस्सा रखें</strong> ({commissionRate}% प्लेटफॉर्म शुल्क)</>
                      ) : (
                        <><strong>Keep {creatorEarningsRate}%</strong> of booking revenue ({commissionRate}% platform fee)</>
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                    <span>
                      {isHi
                        ? "मल्टी-टियर पैकेज, वीडियो शोरील व गियर लिस्ट दिखाएं"
                        : "Publish multi-tier packages, video showreel & gear list"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                    <span>
                      {isHi ? (
                        <><strong>स्पॉन्सर्ड ट्रिप्स</strong> व मुफ्त लक्ज़री स्टे के लिए आवेदन करें</>
                      ) : (
                        <><strong>Apply for sponsored trips</strong> with complimentary luxury stays</>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between gap-3">
                <span className="text-xs text-neutral-500 font-medium">
                  {isHi ? "स्वीकृति:" : "Approval:"}{" "}
                  <strong className="text-neutral-800">{isHi ? "तत्काल" : "Instant"}</strong>
                </span>
                <Link
                  href="/creator/register"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#00AA6C] hover:bg-[#008A57] text-white text-xs font-extrabold shadow-sm hover:shadow transition-all group-hover:translate-x-0.5"
                >
                  {t("home.joinCreatorCta", "Join as Creator")} →
                </Link>
              </div>
            </div>

            {/* Card 2: Brand / Business */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center border border-purple-100 shadow-2xs">
                    <Building2 className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200/60">
                    {isHi ? "होटल व ब्रांड्स" : "Hotels & Brands"}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-neutral-900 group-hover:text-purple-700 transition-colors">
                    {t("home.joinBrandTitle", "Partner as Brand / Hotel")}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    {t("home.joinBrandDesc")}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-neutral-100 text-xs sm:text-sm text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span>
                      {isHi ? (
                        <>कस्टम बजट व डिलिवरेबल्स के साथ <strong>अभियान पोस्ट करें</strong></>
                      ) : (
                        <><strong>Post campaigns</strong> with custom budget & deliverables</>
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span>
                      {isHi
                        ? "कम्प्लिमेंटरी स्टे के साथ स्पॉन्सर्ड ट्रिप्स होस्ट करें"
                        : "Host sponsored trips with complimentary room nights"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span>
                      {isHi ? (
                        <><strong>एस्क्रो सुरक्षा:</strong> काम स्वीकृत होने पर ही भुगतान करें</>
                      ) : (
                        <><strong>Escrow safety:</strong> Pay only when media is approved</>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between gap-3">
                <span className="text-xs text-neutral-500 font-medium">
                  {isHi ? "पोर्टल:" : "Portal:"}{" "}
                  <strong className="text-neutral-800">{isHi ? "ब्रांड हब" : "Brand Hub"}</strong>
                </span>
                <Link
                  href="/business/register"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-black text-white text-xs font-extrabold shadow-sm hover:shadow transition-all group-hover:translate-x-0.5"
                >
                  {t("home.joinBrandCta", "Register Brand")} →
                </Link>
              </div>
            </div>

            {/* Card 3: Trip Planner */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-100 shadow-2xs">
                    <Compass className="w-6 h-6 text-amber-600" />
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60">
                    {isHi ? "टूर कैप्टन" : "Tour Captain"}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-neutral-900 group-hover:text-amber-700 transition-colors">
                    {t("home.joinPlannerTitle", "Trip Planner & Tour Captain")}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    {t("home.joinPlannerDesc")}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-neutral-100 text-xs sm:text-sm text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      {isHi ? (
                        <>दैनिक कार्यक्रम सहित <strong>बहु-दिवसीय यात्राएं</strong> पब्लिश करें</>
                      ) : (
                        <><strong>Publish multi-day itineraries</strong> with daily schedules</>
                      )}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      {isHi
                        ? "समर्पित ट्रिप प्लानर स्टूडियो डैशबोर्ड और गेस्ट लिस्ट"
                        : "Dedicated Trip Planner Studio dashboard & guests list"}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      {isHi ? (
                        <><strong>सत्यापित बैज:</strong> MSME / GSTIN / टूर एजेंसी लाइसेंस</>
                      ) : (
                        <><strong>Verified badge:</strong> MSME / GSTIN / Tour Agency License</>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between gap-3">
                <span className="text-xs text-neutral-500 font-medium">
                  {isHi ? "समीक्षा:" : "Review:"}{" "}
                  <strong className="text-neutral-800">{isHi ? "24-48 घंटे" : "24-48 hours"}</strong>
                </span>
                <Link
                  href="/join/planner"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold shadow-sm hover:shadow transition-all group-hover:translate-x-0.5"
                >
                  {t("home.joinPlannerCta", "Apply as Planner")} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
