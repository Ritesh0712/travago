"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  X,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Heart,
  Share2,
  MapPin,
  ChevronUp,
  ChevronDown,
  Sparkles,
  Check,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trCategory } from "@/lib/translations";

export interface ReelItem {
  id: string;
  title: string;
  category?: string;
  mediaUrl: string;
  thumbnailUrl?: string | null;
  location?: string | null;
  creatorName?: string;
  creatorSlug?: string;
  creatorImage?: string;
  creatorStartingPrice?: number;
}

interface ReelModalProps {
  isOpen: boolean;
  onClose: () => void;
  reels: ReelItem[];
  initialIndex?: number;
}

export function ReelModal({
  isOpen,
  onClose,
  reels,
  initialIndex = 0,
}: ReelModalProps) {
  const { language, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [likeCount, setLikeCount] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setVideoError(false);
  }, [currentIndex]);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(Math.min(initialIndex, Math.max(0, reels.length - 1)));
      setIsPlaying(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen, initialIndex, reels.length]);

  const currentReel = reels[currentIndex];

  // Sync video play/pause
  useEffect(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.play().catch(() => {
        // Autoplay may be blocked if unmuted
        setIsPlaying(false);
      });
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying, currentIndex]);

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown" || e.key === "j") handleNext();
      if (e.key === "ArrowUp" || e.key === "k") handlePrev();
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
      if (e.key === "m") {
        setIsMuted((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, reels.length]);

  if (!isOpen || !currentReel) return null;

  const handleNext = () => {
    if (currentIndex < reels.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setProgress(0);
      setIsPlaying(true);
    }
  };

  const toggleLike = (id: string) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
    setLikeCount((prev) => ({
      ...prev,
      [id]: (prev[id] || 1240) + (liked[id] ? -1 : 1),
    }));
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    }
  };

  const isCurrentLiked = liked[currentReel.id] ?? false;
  const currentLikes = likeCount[currentReel.id] ?? 1240;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md transition-opacity animate-in fade-in duration-200">
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close Reels Player"
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all cursor-pointer"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Main Reels Container (9:16 aspect ratio) */}
      <div className="relative w-full h-full sm:h-[88vh] sm:max-w-md sm:rounded-3xl overflow-hidden bg-neutral-950 shadow-2xl flex flex-col justify-between border border-white/10">
        {/* Top Progress Bar */}
        <div className="absolute top-0 inset-x-0 z-30 h-1 bg-white/20">
          <div
            className="h-full bg-[#00AA6C] transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Top Header Controls */}
        <div className="relative z-30 flex items-center justify-between p-4 pt-5 bg-gradient-to-b from-black/80 via-black/30 to-transparent">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full bg-[#00AA6C] text-black text-[11px] font-black uppercase tracking-wider flex items-center gap-1 shadow-xs">
              <Sparkles className="w-3 h-3" /> {t("creators.reelBtn", "Reel")} {currentIndex + 1} / {reels.length}
            </span>
            {currentReel.category && (
              <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-white/90 text-[10px] font-semibold border border-white/10">
                {trCategory(currentReel.category, language)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label="Toggle Sound"
              className="p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md text-white border border-white/15 transition-all cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#34E0A1]" />}
            </button>
            <button
              onClick={onClose}
              aria-label="Close Reels Player"
              className="p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md text-white border border-white/15 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Canvas & Tap-to-Pause Layer */}
        <div
          onClick={() => setIsPlaying((prev) => !prev)}
          className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer bg-neutral-950"
        >
          {(videoError || !currentReel.mediaUrl.match(/\.(mp4|webm|mov)(\?|$)/i)) && (currentReel.thumbnailUrl || !currentReel.mediaUrl.match(/\.(mp4|webm|mov)(\?|$)/i)) ? (
            <div className="absolute inset-0 bg-neutral-950 overflow-hidden">
              <img
                src={currentReel.thumbnailUrl || currentReel.mediaUrl}
                alt={currentReel.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/50" />
            </div>
          ) : (
            <video
              ref={videoRef}
              src={currentReel.mediaUrl}
              poster={currentReel.thumbnailUrl || undefined}
              loop
              playsInline
              autoPlay
              muted={isMuted}
              onError={() => setVideoError(true)}
              onTimeUpdate={handleTimeUpdate}
              className="w-full h-full object-cover"
            />
          )}

          {/* Pause overlay icon */}
          {!isPlaying && (
            <div className="absolute z-20 w-16 h-16 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/20 animate-scale-in">
              <Play className="w-8 h-8 ml-1 fill-white" />
            </div>
          )}
        </div>

        {/* Floating Right Side Action Rail */}
        <div className="absolute right-3 bottom-24 z-30 flex flex-col items-center gap-4 text-white">
          {/* Like */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleLike(currentReel.id);
            }}
            className="flex flex-col items-center gap-1 group cursor-pointer"
          >
            <div
              className={`p-3 rounded-full backdrop-blur-md transition-all ${
                isCurrentLiked
                  ? "bg-rose-500 text-white scale-110"
                  : "bg-black/50 text-white hover:bg-black/70 border border-white/10"
              }`}
            >
              <Heart
                className={`w-5 h-5 ${
                  isCurrentLiked ? "fill-white" : ""
                } transition-transform group-hover:scale-110`}
              />
            </div>
            <span className="text-[11px] font-bold drop-shadow-md">
              {currentLikes.toLocaleString()}
            </span>
          </button>

          {/* Share */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleShare();
            }}
            className="flex flex-col items-center gap-1 group cursor-pointer"
          >
            <div className="p-3 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-md text-white border border-white/10 transition-all">
              {copied ? (
                <Check className="w-5 h-5 text-[#34E0A1]" />
              ) : (
                <Share2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
              )}
            </div>
            <span className="text-[11px] font-bold drop-shadow-md">
              {copied ? (language === "hi" ? "कॉपी हुआ" : "Copied") : (language === "hi" ? "शेयर" : "Share")}
            </span>
          </button>

          {/* Reel Up/Down Navigators */}
          <div className="flex flex-col gap-1.5 pt-2">
            <button
              disabled={currentIndex === 0}
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="p-2 rounded-full bg-black/40 hover:bg-black/70 disabled:opacity-30 disabled:cursor-not-allowed backdrop-blur-md text-white border border-white/10 cursor-pointer"
              title="Previous Reel (Up Arrow)"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <button
              disabled={currentIndex === reels.length - 1}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="p-2 rounded-full bg-black/40 hover:bg-black/70 disabled:opacity-30 disabled:cursor-not-allowed backdrop-blur-md text-white border border-white/10 cursor-pointer"
              title="Next Reel (Down Arrow)"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Creator Meta & Hire CTA Overlay */}
        <div className="relative z-30 p-4 pb-6 bg-gradient-to-t from-black/95 via-black/60 to-transparent space-y-3">
          {/* Creator Profile Link */}
          {currentReel.creatorSlug && (
            <div className="flex items-center justify-between gap-2">
              <Link
                href={`/creators/${currentReel.creatorSlug}`}
                onClick={onClose}
                className="flex items-center gap-2.5 group"
              >
                <img
                  src={currentReel.creatorImage || "/images/avatar-default.svg"}
                  alt={currentReel.creatorName || "Creator"}
                  className="w-10 h-10 rounded-full object-cover border-2 border-white/80 group-hover:scale-105 transition-transform"
                />
                <div>
                  <p className="text-white font-extrabold text-sm drop-shadow-md group-hover:text-[#34E0A1] transition-colors flex items-center gap-1">
                    {currentReel.creatorName || "Verified Creator"}
                  </p>
                  {currentReel.creatorStartingPrice && (
                    <p className="text-[11px] text-emerald-300 font-semibold">
                      {language === "hi" ? `₹${currentReel.creatorStartingPrice.toLocaleString("en-IN")} / दिन से` : `From ₹${currentReel.creatorStartingPrice.toLocaleString("en-IN")} / day`}
                    </p>
                  )}
                </div>
              </Link>

              <Link
                href={`/creators/${currentReel.creatorSlug}`}
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs shadow-md transition-all transform hover:scale-105 shrink-0"
              >
                {t("creators.hire", "Hire Creator")} →
              </Link>
            </div>
          )}

          {/* Title and Location */}
          <div className="pr-14 space-y-1">
            <h4 className="text-white font-bold text-sm leading-snug drop-shadow-md">
              {currentReel.title}
            </h4>
            {currentReel.location && (
              <p className="text-xs text-neutral-300 flex items-center gap-1 drop-shadow-sm">
                <MapPin className="w-3.5 h-3.5 text-[#34E0A1]" />
                {currentReel.location}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
