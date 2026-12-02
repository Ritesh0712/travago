"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Camera,
  CheckCircle2,
  Instagram,
  MapPin,
  Star,
  Video,
  Youtube,
  Play,
} from "lucide-react";
import { ReelModal, ReelItem } from "@/components/ReelModal";
import { useLanguage } from "@/context/LanguageContext";
import { trCategory, trState } from "@/lib/translations";

export interface CreatorCardData {
  id: string;
  slug: string;
  displayName: string;
  tagline?: string | null;
  bio: string;
  primaryCategory: string;
  city: string;
  state: string;
  startingPrice: number;
  profileImage: string;
  coverImage: string;
  instagramHandle?: string | null;
  instagramFollowers?: number;
  youtubeHandle?: string | null;
  youtubeSubscribers?: number;
  ratings: number;
  reviewCount: number;
  isVerified: boolean;
  featured?: boolean;
  portfolios?: Array<{
    id: string;
    mediaUrl: string;
    thumbnailUrl?: string | null;
    mediaType?: string;
    title: string;
    category?: string;
    location?: string | null;
  }>;
  services?: Array<{
    id: string;
    title: string;
    price: number;
  }>;
}

export function CreatorCard({ creator }: { creator: CreatorCardData }) {
  const [reelModalOpen, setReelModalOpen] = useState(false);
  const { language, t } = useLanguage();

  const formatFollowers = (count: number = 0) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${Math.round(count / 1000)}k`;
    return `${count}`;
  };

  const videoReels: ReelItem[] = (creator.portfolios || [])
    .filter((p) => p.mediaType === "video" || p.category?.toLowerCase().includes("reel"))
    .map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      mediaUrl: p.mediaUrl,
      thumbnailUrl: p.thumbnailUrl || (p.mediaUrl.endsWith(".mp4") ? creator.coverImage : p.mediaUrl),
      location: p.location,
      creatorName: creator.displayName,
      creatorSlug: creator.slug,
      creatorImage: creator.profileImage,
      creatorStartingPrice: creator.startingPrice,
    }));

  return (
    <>
      <article className="group h-full bg-white rounded-2xl sm:rounded-3xl border border-neutral-200/90 overflow-hidden card-interactive flex flex-col justify-between shadow-xs">
        <div>
          {/* Cover Image & Category Badges */}
          <div className="relative h-44 sm:h-52 w-full bg-neutral-100 overflow-hidden">
            <img
              src={creator.coverImage || "/images/banner-default.jpg"}
              alt={creator.displayName}
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Category Pill */}
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-xs font-bold flex items-center gap-1.5 border border-white/15 shadow-xs">
              {creator.primaryCategory.includes("Drone") || creator.primaryCategory.includes("Video") ? (
                <Video className="w-3.5 h-3.5 text-[#34E0A1]" />
              ) : (
                <Camera className="w-3.5 h-3.5 text-[#34E0A1]" />
              )}
              {trCategory(creator.primaryCategory, language)}
            </span>

            {/* Verified Badge */}
            {creator.isVerified && (
              <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#EAFBF4] text-[#006B43] text-xs font-bold flex items-center gap-1 border border-emerald-200 shadow-xs animate-pulse-glow">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" />
                {t("creators.verified", "Verified")}
              </span>
            )}

            {/* Watch Reel Quick Button */}
            {videoReels.length > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setReelModalOpen(true);
                }}
                className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-rose-600/90 hover:bg-rose-600 text-white flex items-center justify-center backdrop-blur-md shadow-lg transition-transform hover:scale-110 cursor-pointer opacity-90 group-hover:opacity-100"
                title="Watch Creator Reel"
              >
                <Play className="w-5 h-5 ml-0.5 fill-white" />
              </button>
            )}

            {/* Social Reach Badge */}
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs font-bold">
              {creator.instagramHandle && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20">
                  <Instagram className="w-3 h-3 text-[#34E0A1]" />
                  {formatFollowers(creator.instagramFollowers)}
                </span>
              )}
              {creator.youtubeHandle && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20">
                  <Youtube className="w-3 h-3 text-rose-400" />
                  {formatFollowers(creator.youtubeSubscribers)}
                </span>
              )}
            </div>
          </div>

          {/* Content & Creator Info */}
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-start gap-3">
              <img
                src={creator.profileImage || "/images/avatar-default.svg"}
                alt={creator.displayName}
                className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs shrink-0 -mt-8 relative z-10 bg-white"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h3 className="font-extrabold text-black text-base sm:text-lg group-hover:text-[#006B43] transition-colors truncate">
                    {creator.displayName}
                  </h3>
                  <div className="flex items-center gap-1 text-xs font-extrabold text-black shrink-0">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{creator.ratings.toFixed(1)}</span>
                    <span className="text-neutral-400 font-normal">
                      ({creator.reviewCount})
                    </span>
                  </div>
                </div>
                <p className="text-xs font-medium text-neutral-500 flex items-center gap-1 mt-0.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                  {creator.city}, {trState(creator.state, language)}
                </p>
              </div>
            </div>

            {creator.tagline && (
              <p className="text-xs font-semibold text-neutral-800 line-clamp-1">
                {creator.tagline}
              </p>
            )}

            <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
              {creator.bio}
            </p>

            {/* Portfolio Thumbnail Strip */}
            {creator.portfolios && creator.portfolios.length > 0 && (
              <div className="flex items-center gap-1.5 pt-1">
                {creator.portfolios.slice(0, 3).map((p) => (
                  <div
                    key={p.id}
                    className="w-1/3 h-14 rounded-lg overflow-hidden bg-neutral-100 border border-neutral-200 shrink-0 relative"
                  >
                    <img
                      src={p.mediaUrl.endsWith(".mp4") ? (p.thumbnailUrl || creator.coverImage) : p.mediaUrl}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {(p.mediaType === "video" || p.category?.toLowerCase().includes("reel")) && (
                      <span className="absolute bottom-1 right-1 p-1 rounded-full bg-rose-600 text-white">
                        <Play className="w-2.5 h-2.5 fill-white" />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Pricing & CTA */}
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-t border-neutral-100 flex items-center justify-between gap-2 bg-[#FAFAF8] group-hover:bg-white transition-colors">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold block">
              {t("creators.startingFrom", "Starting from")}
            </span>
            <span className="text-base font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors">
              ₹{creator.startingPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {videoReels.length > 0 && (
              <button
                type="button"
                onClick={() => setReelModalOpen(true)}
                className="px-3 py-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-rose-600" />
                {t("creators.reelBtn", "Reel")}
              </button>
            )}
            <Link
              href={`/creators/${creator.slug}`}
              className="px-4 py-2 rounded-full bg-neutral-900 group-hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 shadow-xs btn-shimmer group-hover:translate-x-0.5"
            >
              {t("creators.hireView", "Hire / View")} →
            </Link>
          </div>
        </div>
      </article>

      {/* Reel Modal */}
      <ReelModal
        isOpen={reelModalOpen}
        onClose={() => setReelModalOpen(false)}
        reels={videoReels}
      />
    </>
  );
}
