"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Camera,
  CheckCircle2,
  DollarSign,
  Globe,
  Instagram,
  Layers,
  MapPin,
  Sparkles,
  Video,
  Youtube,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { ALL_INDIAN_STATES_AND_UTS } from "@/lib/india-data";

const CATEGORIES = [
  "Travel Photographer",
  "Drone Videographer",
  "Instagram Reel Creator",
  "Travel Influencer",
  "Travel Blogger",
  "UGC Creator",
  "Travel Filmmaker",
  "Food & Travel Creator",
  "Local Content Creator",
];

export default function CreatorRegisterPage() {
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const [displayName, setDisplayName] = useState(user?.name || "");
  const [tagline, setTagline] = useState("");
  const [bio, setBio] = useState("");
  const [primaryCategory, setPrimaryCategory] = useState(CATEGORIES[0]);
  const [city, setCity] = useState("");
  const [state, setState] = useState("Goa");
  const [startingPrice, setStartingPrice] = useState("8000");
  const [instagramHandle, setInstagramHandle] = useState("");
  const [instagramFollowers, setInstagramFollowers] = useState("");
  const [youtubeHandle, setYoutubeHandle] = useState("");
  const [portfolioWebsite, setPortfolioWebsite] = useState("");
  const [skills, setSkills] = useState("4K Drone, Lightroom, Reels, Cinematography");

  // Sample service starter package
  const [starterTitle, setStarterTitle] = useState("Standard Travel Shoot & 20 Edited Photos");
  const [starterPrice, setStarterPrice] = useState("10000");
  const [starterDeliverables, setStarterDeliverables] = useState("20 Color-graded photos + 2 Reels");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/login?redirect=/creator/register");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const skillsArray = skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch("/api/creator/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName,
          tagline,
          bio,
          primaryCategory,
          secondaryCategories: [primaryCategory],
          skills: skillsArray,
          city,
          state,
          startingPrice: parseFloat(startingPrice) || 5000,
          instagramHandle: instagramHandle.replace("@", ""),
          instagramFollowers: parseInt(instagramFollowers) || 0,
          youtubeHandle,
          portfolioWebsite,
          sampleServiceTitle: starterTitle,
          sampleServicePrice: parseFloat(starterPrice) || 10000,
          sampleServiceDeliverables: starterDeliverables,
        }),
      });

      const data = await res.json();
      if (res.ok && data.creator) {
        await refreshUser();
        router.push("/creator/dashboard");
      } else {
        setError(data.error || "Failed to create creator profile.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAFAF8] min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-bold">
            <Camera className="w-3.5 h-3.5 text-[#00AA6C]" />
            {isHi ? "क्रिएटर ऑनबोर्डिंग" : "Creator Onboarding"}
          </span>
          <h1 className="text-3xl font-extrabold text-black">
            {isHi ? "ट्रैवल क्रिएटर मार्केटप्लेस से जुड़ें" : "Join the Travel Creator Marketplace"}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto">
            {isHi
              ? "अपनी ट्रैवल फोटोग्राफी, ड्रोन वीडियो और रील्स से कमाई करें। होटल, रिसॉर्ट व यात्रियों से सीधे जुड़ें।"
              : "Monetize your travel photography, drone video, and reels. Connect with hotels, resorts, tourism brands, and private travellers."}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-xs">
          {error && (
            <div className="p-3 mb-5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  Creator Display Name *
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g. Kabir Sen"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  Primary Category *
                </label>
                <select
                  value={primaryCategory}
                  onChange={(e) => setPrimaryCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white font-medium outline-none focus:ring-2 focus:ring-[#00AA6C]"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-neutral-800 mb-1">
                Headline / Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. 4K FPV Drone Filmmaker & Himalayan Mountain Specialist"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>

            <div>
              <label className="block font-bold text-neutral-800 mb-1">
                Creator Bio / Experience *
              </label>
              <textarea
                rows={4}
                required
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell brands and clients about your storytelling style, camera gear, past collaborations, and favourite destinations..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  Operating City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Jaipur, Leh, Panaji"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  Operating State *
                </label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white font-medium outline-none focus:ring-2 focus:ring-[#00AA6C]"
                >
                  {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  Starting Price (₹ INR) *
                </label>
                <input
                  type="number"
                  required
                  min={1000}
                  value={startingPrice}
                  onChange={(e) => setStartingPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>
            </div>

            {/* Social Links */}
            <div className="p-4 rounded-2xl bg-[#FAFAF8] border border-neutral-200 space-y-3">
              <span className="font-extrabold text-black block">
                Social Media Reach &amp; Portfolio Links
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Instagram Handle
                  </label>
                  <input
                    type="text"
                    value={instagramHandle}
                    onChange={(e) => setInstagramHandle(e.target.value)}
                    placeholder="e.g. kabir_drone"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Follower Count
                  </label>
                  <input
                    type="number"
                    value={instagramFollowers}
                    onChange={(e) => setInstagramFollowers(e.target.value)}
                    placeholder="e.g. 50000"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    YouTube Channel Handle
                  </label>
                  <input
                    type="text"
                    value={youtubeHandle}
                    onChange={(e) => setYoutubeHandle(e.target.value)}
                    placeholder="e.g. KabirFilms"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-600 mb-1">
                    Website / Drive Portfolio
                  </label>
                  <input
                    type="url"
                    value={portfolioWebsite}
                    onChange={(e) => setPortfolioWebsite(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Skills & Starter Package */}
            <div>
              <label className="block font-bold text-neutral-800 mb-1">
                Skills &amp; Equipment (comma-separated)
              </label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                placeholder="e.g. 4K Drone, Lightroom, Reels, Underwater, Storytelling"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#EAFBF4] border border-emerald-200 space-y-3">
              <span className="font-extrabold text-[#004F32] block">
                Define Your Starter Service Package
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#004F32] mb-1">
                    Package Title
                  </label>
                  <input
                    type="text"
                    value={starterTitle}
                    onChange={(e) => setStarterTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#004F32] mb-1">
                    Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    value={starterPrice}
                    onChange={(e) => setStarterPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-white outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#004F32] mb-1">
                  Deliverables Breakdown
                </label>
                <input
                  type="text"
                  value={starterDeliverables}
                  onChange={(e) => setStarterDeliverables(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-white outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-black hover:bg-neutral-800 text-white font-extrabold text-sm transition-colors shadow-md disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Publishing Creator Profile..." : "Publish Creator Profile →"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
