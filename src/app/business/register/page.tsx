"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Globe,
  Hotel,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { ALL_INDIAN_STATES_AND_UTS } from "@/lib/india-data";

const BRAND_TYPES = [
  "Hotel & Resort",
  "Heritage Haveli / Homestay",
  "Travel Agency / Tour Operator",
  "Tourism Board / Council",
  "Cafe / Restaurant / Club",
  "Outdoor Adventure & Trekking Co.",
  "Travel Tech / Startup",
  "Lifestyle & Travel Brand",
];

export default function BusinessRegisterPage() {
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const [companyName, setCompanyName] = useState("");
  const [brandType, setBrandType] = useState(BRAND_TYPES[0]);
  const [website, setWebsite] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Rajasthan");
  const [description, setDescription] = useState("");
  const [gstin, setGstin] = useState("");
  const [logo, setLogo] = useState("");
  const [coverImage, setCoverImage] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/login?redirect=/business/register");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/business/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          brandType,
          website,
          city,
          state,
          description,
          gstin,
          logo: logo || user.profilePhoto || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400",
          coverImage: coverImage || "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1400",
        }),
      });

      const data = await res.json();
      if (res.ok && data.business) {
        await refreshUser();
        router.push("/business/dashboard");
      } else {
        setError(data.error || "Failed to register business. Please check fields.");
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-8 sm:py-12 text-black">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header Banner */}
        <div className="text-center max-w-xl mx-auto space-y-2 mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-black uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-[#00AA6C]" />
            {isHi ? "बिज़नेस व ब्रांड पार्टनर" : "Business & Brand Partner"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {isHi ? "Travago पर अपना ब्रांड रजिस्टर करें" : "Register Your Brand on Travago"}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600">
            {isHi
              ? "शीर्ष ट्रैवल क्रिएटर्स, फोटोग्राफर्स और वीडियोग्राफर्स हायर करें। स्पॉन्सर्ड अभियान चलाएं और प्रॉपर्टी बुकिंग बढ़ाएं।"
              : "Hire elite travel creators, photographers & videographers. Publish sponsored campaigns and boost your resort or property bookings."}
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl border border-neutral-200 shadow-xs p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
              {error}
            </div>
          )}

          {!user && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold flex items-center justify-between">
              <span>You must be logged in to register a brand account.</span>
              <Link
                href="/login?redirect=/business/register"
                className="px-3.5 py-1.5 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800"
              >
                Sign In
              </Link>
            </div>
          )}

          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-6">
            {/* Section 1: Brand Info */}
            <div className="space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#006B43] flex items-center gap-1.5">
                <Building2 className="w-4 h-4" />
                1. Company &amp; Entity Profile
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Company / Property Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Taj Lake Palace, Udaipur"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Brand Category *
                  </label>
                  <select
                    value={brandType}
                    onChange={(e) => setBrandType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  >
                    {BRAND_TYPES.map((bt) => (
                      <option key={bt} value={bt}>
                        {bt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    City / Destination *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Udaipur / Munnar / Panaji"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    State / UT *
                  </label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  >
                    {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  Brand Overview &amp; What You Offer *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your hospitality brand, property amenities, experiential tours or promotional campaigns..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Official Website
                  </label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://tajhotels.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    GSTIN / Corporate Registration (Optional)
                  </label>
                  <input
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    placeholder="e.g. 08AAACT1234F1Z0"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Media */}
            <div className="space-y-4 pt-4 border-t border-neutral-100">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#006B43] flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                2. Brand Assets
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Brand Logo URL
                  </label>
                  <input
                    type="url"
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Cover Banner Image URL
                  </label>
                  <input
                    type="url"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Benefits Checklist */}
            <div className="p-4 rounded-2xl bg-[#EAFBF4] border border-[#00AA6C]/30 space-y-2 text-xs text-[#004F32]">
              <p className="font-extrabold flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#00AA6C]" />
                Brand Privileges on Travago India:
              </p>
              <ul className="space-y-1 list-disc pl-4 font-semibold">
                <li>Post promotional campaigns with custom budgets &amp; deliverables</li>
                <li>Host sponsored trips &amp; complimentary stays for verified creators</li>
                <li>Direct messaging and portfolio review before hiring</li>
                <li>Safe escrow payment release only upon deliverable approval</li>
              </ul>
            </div>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || !user}
                className="w-full py-3.5 rounded-full bg-black hover:bg-neutral-800 text-white font-extrabold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm hover:scale-[1.01]"
              >
                {loading ? "Registering Brand..." : "Register Brand Profile →"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
