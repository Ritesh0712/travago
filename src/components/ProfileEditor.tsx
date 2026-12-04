"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Instagram,
  Languages as LanguagesIcon,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
  Wallet,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  ALL_INDIAN_STATES_AND_UTS,
  getCitiesForState,
  INDIAN_LANGUAGES_LIST,
} from "@/lib/india-data";
import { ImageUploadField } from "@/components/ImageUploadField";

export function ProfileEditor() {
  const { user, refreshUser } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("/images/avatar-default.svg");
  const [gender, setGender] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [state, setState] = useState("Uttarakhand");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [selectedLangs, setSelectedLangs] = useState<string[]>(["Hindi", "English"]);
  const [bio, setBio] = useState("");
  const [instagramHandle, setInstagramHandle] = useState("");
  const [website, setWebsite] = useState("");
  const [payoutDetails, setPayoutDetails] = useState("");

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    setName(user.name || "");
    setPhone(user.phone ? user.phone.replace(/\D/g, "").slice(-10) : "");
    setProfilePhoto(user.profilePhoto || "/images/avatar-default.svg");
    setGender(user.gender || "");
    setDateOfBirth(user.dateOfBirth || "");
    setEmergencyContact(user.emergencyContact || "");
    setState(user.state || "Uttarakhand");
    setCity(user.city || "");
    setAddress(user.address || "");
    if (user.languages) {
      const langs = user.languages
        .split(",")
        .map((l) => l.trim())
        .filter(Boolean);
      if (langs.length > 0) setSelectedLangs(langs);
    }
    setBio(user.bio || "");
    setInstagramHandle(user.instagramHandle || "");
    setWebsite(user.website || "");
    setPayoutDetails(user.payoutDetails || "");
  }, [user]);

  const stateCities = getCitiesForState(state);

  const toggleLanguage = (lang: string) => {
    if (selectedLangs.includes(lang)) {
      if (selectedLangs.length > 1) {
        setSelectedLangs(selectedLangs.filter((l) => l !== lang));
      }
    } else {
      setSelectedLangs([...selectedLangs, lang]);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      setError(
        isHi
          ? "कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।"
          : "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          profilePhoto,
          gender,
          dateOfBirth,
          emergencyContact,
          state,
          city,
          address,
          languages: selectedLangs.join(", "),
          bio,
          instagramHandle: instagramHandle.replace(/^@/, ""),
          website,
          payoutDetails,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not update profile.");
      } else {
        await refreshUser();
        setMessage(
          isHi
            ? "आपकी सभी प्रोफ़ाइल जानकारी सुरक्षित रूप से सेव हो गई है!"
            : "All profile details have been saved cleanly!"
        );
      }
    } catch {
      setError("Network error while saving profile.");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <form
      onSubmit={handleSave}
      autoComplete="off"
      className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-xs space-y-6 text-[#14261F]"
    >
      {/* Top Profile Summary Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-100">
        <div className="flex items-center gap-3.5">
          <img
            src={profilePhoto || "/images/avatar-default.svg"}
            alt={name || user.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-[#00AA6C]"
          />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-extrabold text-[#07241A]">
                {isHi ? "मेरी प्रोफ़ाइल व विवरण" : "My Profile & Complete Details"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EAFBF4] text-[#004F32] text-[10px] font-black uppercase border border-[#00AA6C]/30">
                {user.role}
              </span>
              {user.isVerified && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#00AA6C] text-white text-[10px] font-black inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Verified
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-500 mt-0.5">
              {isHi
                ? "यहाँ से आप अपना मोबाइल नंबर, पता, भाषाएं, सोशल लिंक और पेआउट विवरण अपडेट कर सकते हैं।"
                : "Update your personal contact details, location, languages, bio, social handles, and payout info in one place."}
            </p>
          </div>
        </div>

        <Link
          href="/verify"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAFBF4] hover:bg-[#d7f7ea] border border-[#00AA6C]/30 text-[#004F32] text-xs font-extrabold whitespace-nowrap self-start sm:self-auto"
        >
          <ShieldCheck className="w-4 h-4 text-[#00AA6C]" />
          {user.isVerified
            ? isHi ? "KYC सत्यापित ✓" : "KYC Verified ✓"
            : isHi ? "KYC दस्तावेज़ सत्यापित करें →" : "Verify ID / KYC →"}
        </Link>
      </div>

      {message && (
        <div className="p-3.5 rounded-2xl bg-[#EAFBF4] border border-[#00AA6C]/40 text-xs sm:text-sm text-[#004F32] font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-700 font-bold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Section 1: Basic & Contact Info */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-[#006B43] flex items-center gap-1.5">
          <UserCheck className="w-4 h-4" />
          {isHi ? "1. बुनियादी व संपर्क विवरण" : "1. Basic & Contact Details"}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {isHi ? "पूरा नाम *" : "Full Name *"}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {isHi ? "ईमेल पता" : "Email Address"}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                readOnly
                value={user.email}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-600 font-medium outline-none cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {isHi ? "मोबाइल नंबर (अनिवार्य) *" : "Mobile Number (Mandatory) *"}
            </label>
            <div className="flex items-center rounded-xl border border-neutral-300 bg-[#F9F9F7] focus-within:bg-white focus-within:border-black overflow-hidden">
              <span className="px-3 py-2.5 text-xs font-bold text-neutral-700 bg-neutral-200/70 border-r border-neutral-300 shrink-0 select-none">
                🇮🇳 +91
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="9876543210"
                className="w-full px-3 py-2.5 text-sm font-semibold text-[#14261F] bg-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {isHi ? "आपातकालीन संपर्क (Emergency Contact)" : "Emergency / Alternate Contact"}
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                placeholder="e.g. +91 9811122334 (Family / Friend)"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {isHi ? "लिंग (Gender)" : "Gender"}
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other / Non-Binary</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {isHi ? "जन्म तिथि (Date of Birth)" : "Date of Birth"}
            </label>
            <input
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
            />
          </div>
        </div>

        <ImageUploadField
          label={isHi ? "प्रोफ़ाइल फ़ोटो" : "Profile Photo"}
          value={profilePhoto}
          onChange={setProfilePhoto}
          defaultPreview="/images/avatar-default.svg"
        />
      </div>

      {/* Section 2: Location & Address */}
      <div className="space-y-4 pt-4 border-t border-neutral-100">
        <h3 className="text-xs font-black uppercase tracking-wider text-[#006B43] flex items-center gap-1.5">
          <MapPin className="w-4 h-4" />
          {isHi ? "2. शहर, राज्य व पता" : "2. City, State & Address"}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {isHi ? "राज्य / केंद्रशासित प्रदेश" : "State / UT"}
            </label>
            <select
              value={state}
              onChange={(e) => {
                const next = e.target.value;
                setState(next);
                const list = getCitiesForState(next);
                if (list.length > 0 && !city) setCity(list[0]);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
            >
              {ALL_INDIAN_STATES_AND_UTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              {isHi ? "शहर / कस्बा" : "City / Town"}
            </label>
            <input
              type="text"
              list="profile-city-options"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Rishikesh, Jaipur, Mumbai"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
            />
            <datalist id="profile-city-options">
              {stateCities.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            {isHi ? "पूरा पता व पिनकोड" : "Full Street Address & PIN Code"}
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="House/Flat No, Street, Landmark, PIN Code"
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] text-sm font-medium outline-none focus:border-black"
          />
        </div>
      </div>

      {/* Section 3: Bio, Languages, Socials & Payout */}
      <div className="space-y-4 pt-4 border-t border-neutral-100">
        <h3 className="text-xs font-black uppercase tracking-wider text-[#006B43] flex items-center gap-1.5">
          <LanguagesIcon className="w-4 h-4" />
          {isHi ? "3. बायो, भाषाएं, सोशल मीडिया व पेआउट" : "3. Bio, Languages, Social Links & Payout"}
        </h3>

        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1.5">
            {isHi ? "भाषाएं" : "Languages Spoken"}
          </label>
          <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2.5 rounded-2xl border border-neutral-200 bg-[#F9F9F7]">
            {INDIAN_LANGUAGES_LIST.map((lang) => {
              const active = selectedLangs.includes(lang);
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => toggleLanguage(lang)}
                  className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                    active
                      ? "bg-[#002B11] text-[#34E0A1]"
                      : "bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100"
                  }`}
                >
                  {active && "✓ "}
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            {isHi ? "अपने बारे में (Bio / Travel Interests)" : "About Me / Bio & Travel Preferences"}
          </label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell travellers, creators, or brands about yourself, your work style, or travel preferences..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] text-xs sm:text-sm font-medium outline-none focus:border-black"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              Instagram Handle
            </label>
            <div className="relative">
              <Instagram className="w-4 h-4 text-pink-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={instagramHandle}
                onChange={(e) => setInstagramHandle(e.target.value)}
                placeholder="@yourhandle"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              Website / Portfolio
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://..."
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 mb-1">
              UPI ID / Bank Payout Details
            </label>
            <div className="relative">
              <Wallet className="w-4 h-4 text-[#00AA6C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={payoutDetails}
                onChange={(e) => setPayoutDetails(e.target.value)}
                placeholder="name@okhdfcbank"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-[#14261F] font-medium outline-none focus:border-black"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-neutral-500">
          {isHi
            ? "नोट: क्रिएटर/बिज़नेस अकाउंट की लोकेशन, बायो और लिंक भी ऑटो-अपडेट हो जाएंगे।"
            : "Note: Connected creator/brand locations, bio, photo, and social links sync automatically."}
        </p>
        <button
          type="submit"
          disabled={saving}
          className="px-7 py-3 rounded-full bg-[#002B11] hover:bg-black text-[#34E0A1] font-extrabold text-xs sm:text-sm whitespace-nowrap cursor-pointer transition-all shadow-sm disabled:opacity-60"
        >
          {saving
            ? isHi ? "सेव हो रहा है..." : "Saving Profile..."
            : isHi ? "सभी प्रोफ़ाइल विवरण सेव करें ✓" : "Save All Profile Details ✓"}
        </button>
      </div>
    </form>
  );
}
