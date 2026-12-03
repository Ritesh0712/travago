"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  MapPin,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trSlideText } from "@/lib/translations";

export interface HeroSlideData {
  id: string;
  title: string;
  subtitle?: string | null;
  badge?: string | null;
  image: string;
  ctaText?: string | null;
  ctaLink?: string | null;
  sortOrder?: number;
  isActive?: boolean;
}

const DEFAULT_SLIDES: HeroSlideData[] = [
  {
    id: "default-1",
    title: "Sacred Himalayan Yatras & Kedarnath Trails",
    subtitle:
      "Experience divine morning aartis, high-altitude alpine stays, and verified mountain captains starting from Rishikesh Tapovan.",
    badge: "Uttarakhand • 5-Day Packages",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=80",
    ctaText: "View Kedarnath Trips",
    ctaLink: "/trips",
  },
  {
    id: "default-2",
    title: "Palaces, Forts & Desert Shoots in Rajasthan",
    subtitle:
      "Capture Amber Fort, Jaisalmer sand dunes, and colorful Johari bazaars with verified travel photographers and drone creators.",
    badge: "Rajasthan • Verified Creators",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Rajasthan Creators",
    ctaLink: "/creators?state=Rajasthan",
  },
  {
    id: "default-3",
    title: "Munnar Tea Hills & Alleppey Houseboat Shoots",
    subtitle:
      "Glide through peaceful Vembanad backwaters and capture cinematic 4K drone reels with native Kerala filmmakers.",
    badge: "God's Own Country • Kerala",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Discover Kerala Creators",
    ctaLink: "/creators?state=Kerala",
  },
  {
    id: "default-4",
    title: "Spiti Valley & Ladakh High-Pass Expeditions",
    subtitle:
      "High-altitude 4x4 road trips across Kaza, Key Monastery, Pangong Tso, and the world's highest post office at Hikkim.",
    badge: "Himachal & Ladakh • Multi-Day Circuits",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=80",
    ctaText: "View Spiti Expeditions",
    ctaLink: "/trips",
  },
  {
    id: "default-5",
    title: "Subah-e-Banaras & Ancient Kashi Spiritual Shoots",
    subtitle:
      "Witness ethereal Dashashwamedh Ganga Aarti, silk weavers of Chowk, and sunrise boat shoots along sacred ghats.",
    badge: "Uttar Pradesh • Cinematic Shoots",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1600&q=80",
    ctaText: "Find Varanasi Creators",
    ctaLink: "/creators?city=Varanasi",
  },
];

export function HomeHeroSlider({
  initialSlides = [],
}: {
  initialSlides?: HeroSlideData[];
}) {
  const { language, t } = useLanguage();
  const slides = initialSlides.length > 0 ? initialSlides : DEFAULT_SLIDES;
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    setTouchStart(null);
  };

  const currentSlide = slides[current] || slides[0];

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-950 text-white shadow-xl sm:shadow-2xl border border-neutral-800 select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Slides - Compact on PC (300px) and properly proportioned on mobile (200px-220px) */}
      <div className="relative h-[200px] xs:h-[220px] sm:h-[260px] lg:h-[300px] w-full">
        {slides.map((s, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={s.id || idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={s.image}
                alt={s.title}
                className="w-full h-full object-cover object-center scale-105 transition-transform duration-[6000ms] ease-out transform group-hover:scale-100"
              />
              {/* Tripadvisor-inspired Dark Gradient Overlays for high readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 lg:bg-gradient-to-r lg:from-black/95 lg:via-black/70 lg:to-transparent" />
            </div>
          );
        })}

        {/* Foreground Content for Current Slide */}
        <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-14 lg:px-16 flex flex-col justify-end lg:justify-center pb-8 sm:pb-9 lg:pb-0">
          <div className="max-w-2xl space-y-1.5 sm:space-y-2.5">
            {/* Location / Category Badge */}
            {currentSlide.badge && (
              <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#34E0A1] text-[#002215] text-[10px] sm:text-xs font-extrabold shadow-[0_0_16px_rgba(52,224,161,0.55)]">
                <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span>{trSlideText(currentSlide.badge, language)}</span>
              </div>
            )}

            {/* Title - responsive sizing: clean & readable on mobile, elegant on desktop */}
            <h2 className="text-base xs:text-lg sm:text-2xl lg:text-3xl font-extrabold tracking-tight leading-snug text-white drop-shadow-md">
              {trSlideText(currentSlide.title, language)}
            </h2>

            {/* Subtitle / Text - compact 1-2 lines */}
            {currentSlide.subtitle && currentSlide.subtitle.trim() !== "" && (
              <p className="text-[11px] sm:text-xs md:text-sm text-white/90 line-clamp-1 sm:line-clamp-2 leading-relaxed max-w-xl">
                {trSlideText(currentSlide.subtitle, language)}
              </p>
            )}

            {/* Optional CTA Button - renders only if a link is configured */}
            {currentSlide.ctaLink && currentSlide.ctaLink.trim() !== "" && (
              <div className="flex flex-wrap items-center gap-2 pt-0.5 sm:pt-1">
                <Link
                  href={currentSlide.ctaLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#34E0A1] hover:bg-[#49F2B4] text-[#002215] font-extrabold text-xs sm:text-sm transition-all shadow-[0_0_18px_rgba(52,224,161,0.45)] hover:scale-[1.03]"
                >
                  <span>{trSlideText(currentSlide.ctaText?.trim() || "Explore Now", language) || t("hero.exploreNow", "Explore Now")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Arrow Navigation Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-110 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Slide"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-30 w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 items-center justify-center transition-all opacity-85 hover:opacity-100 hover:scale-110 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Bottom Bar: Indicators & Pause Control */}
        <div className="absolute bottom-2 sm:bottom-3.5 left-0 right-0 z-30 px-3.5 sm:px-8 max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id || idx}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 sm:h-2 transition-all duration-300 rounded-full cursor-pointer ${
                  idx === current
                    ? "w-6 sm:w-8 bg-[#34E0A1]"
                    : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold text-white/80">
            <span className="inline-block px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs border border-white/10">
              {current + 1} / {slides.length}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play slider" : "Pause slider"}
              className="p-1 sm:p-1.5 rounded-full bg-black/60 hover:bg-black text-white/80 hover:text-white transition-colors"
              title={isPaused ? "Play" : "Pause auto-scroll"}
            >
              {isPaused ? (
                <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              ) : (
                <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
