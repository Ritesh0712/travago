"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  ALL_INDIAN_STATES_AND_UTS,
  getCitiesForState,
  INDIAN_LANGUAGES_LIST,
} from "@/lib/india-data";
import { ImageUploadField } from "@/components/ImageUploadField";

interface VerificationAppRecord {
  id: string;
  type: string;
  name: string;
  companyOrBrand?: string | null;
  email: string;
  phone: string;
  emergencyContact?: string | null;
  address?: string | null;
  city: string;
  state: string;
  languages: string;
  operatorType?: string | null;
  expertise?: string | null;
  websiteOrSocial?: string | null;
  bio: string;
  profilePhoto: string;
  documentType: string;
  documentNumber: string;
  documentImage: string;
  secondaryDocType?: string | null;
  secondaryDocNumber?: string | null;
  secondaryDocImage?: string | null;
  experienceYears: number;
  payoutDetails?: string | null;
  status: string;
  adminNote?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
}

export default function VerifyAccountPage() {
  const { user, creatorProfile, businessProfile, loading: authLoading, refreshUser } =
    useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const [checkingStatus, setCheckingStatus] = useState(true);
  const [latestApp, setLatestApp] = useState<VerificationAppRecord | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Form states
  const [verificationType, setVerificationType] = useState<
    "user" | "creator" | "business" | "planner"
  >("user");
  const [name, setName] = useState("");
  const [companyOrBrand, setCompanyOrBrand] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emergencyContact, setEmergencyContact] = useState("");
  const [profilePhoto, setProfilePhoto] = useState("/images/avatar-default.svg");

  const [state, setState] = useState("Uttarakhand");
  const [city, setCity] = useState("Rishikesh");
  const [address, setAddress] = useState("");
  const [selectedLangs, setSelectedLangs] = useState<string[]>(["Hindi", "English"]);
  const [operatorType, setOperatorType] = useState("Verified Traveller / Individual");
  const [expertise, setExpertise] = useState("");
  const [websiteOrSocial, setWebsiteOrSocial] = useState("");
  const [experienceYears, setExperienceYears] = useState("1");
  const [bio, setBio] = useState("");

  const [documentType, setDocumentType] = useState("Aadhaar Card");
  const [documentNumber, setDocumentNumber] = useState("");
  const [documentImage, setDocumentImage] = useState("");
  const [secondaryDocType, setSecondaryDocType] = useState("");
  const [secondaryDocNumber, setSecondaryDocNumber] = useState("");
  const [secondaryDocImage, setSecondaryDocImage] = useState("");
  const [payoutDetails, setPayoutDetails] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const stateCities = getCitiesForState(state);

  const loadVerificationStatus = useCallback(async () => {
    setCheckingStatus(true);
    try {
      const res = await fetch("/api/partner-applications/status", { cache: "no-store" });
      if (res.ok) {
        const d = await res.json();
        setLatestApp(d.application ?? null);
        if (!d.application) {
          setShowForm(true);
        }
      }
    } finally {
      setCheckingStatus(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadVerificationStatus();
      setName((prev) => prev || user.name || "");
      setEmail((prev) => prev || user.email || "");
      setPhone((prev) => prev || (user.phone ? `+91 ${user.phone}` : ""));
      setProfilePhoto((prev) =>
        prev === "/images/avatar-default.svg" && user.profilePhoto
          ? user.profilePhoto
          : prev
      );

      if (user.role === "creator" || user.creatorProfileId) {
        setVerificationType("creator");
        setOperatorType("Travel Creator / Photographer");
        if (creatorProfile) {
          setCompanyOrBrand(creatorProfile.displayName || "");
          setState(creatorProfile.state || "Goa");
          setCity(creatorProfile.city || "Panaji");
          setBio(creatorProfile.bio || "");
          setWebsiteOrSocial(
            creatorProfile.instagramHandle
              ? `https://instagram.com/${creatorProfile.instagramHandle}`
              : ""
          );
        }
      } else if (user.role === "business" || user.businessProfileId) {
        setVerificationType("business");
        setOperatorType("Hotel / Brand / Agency");
        if (businessProfile) {
          setCompanyOrBrand(businessProfile.companyName || "");
          setState(businessProfile.state || "Rajasthan");
          setCity(businessProfile.city || "Jaipur");
        }
      } else if (user.role === "planner") {
        setVerificationType("planner");
        setOperatorType("Tour Operator / Trip Planner");
      }
    } else if (!authLoading) {
      setCheckingStatus(false);
    }
  }, [user, authLoading, creatorProfile, businessProfile, loadVerificationStatus]);

  const handleStateChange = (nextState: string) => {
    setState(nextState);
    const cities = getCitiesForState(nextState);
    if (cities.length > 0) setCity(cities[0]);
  };

  const toggleLanguage = (lang: string) => {
    if (selectedLangs.includes(lang)) {
      if (selectedLangs.length > 1) {
        setSelectedLangs(selectedLangs.filter((l) => l !== lang));
      }
    } else {
      setSelectedLangs([...selectedLangs, lang]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/partner-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: verificationType,
          name,
          companyOrBrand: companyOrBrand || null,
          email,
          phone,
          emergencyContact: emergencyContact || null,
          address: address || null,
          city,
          state,
          languages: selectedLangs.join(", "),
          operatorType,
          expertise: expertise || null,
          websiteOrSocial: websiteOrSocial || null,
          experienceYears: Number(experienceYears) || 1,
          bio: bio || `${verificationType.toUpperCase()} Account KYC & Identity Verification`,
          profilePhoto,
          documentType,
          documentNumber,
          documentImage: documentImage || "/images/trip-default.svg",
          secondaryDocType: secondaryDocType || null,
          secondaryDocNumber: secondaryDocNumber || null,
          secondaryDocImage: secondaryDocImage || null,
          payoutDetails: payoutDetails || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to submit verification request.");
        setSubmitting(false);
        return;
      }

      setLatestApp(data.application);
      setShowForm(false);
      setSuccessMsg(
        isHi
          ? "आपका सत्यापन आवेदन सभी विवरणों के साथ एडमिन को भेज दिया गया है!"
          : "Your verification details and documents have been submitted to Travago Admin!"
      );
      await refreshUser();
    } catch {
      setError("Network error while submitting verification details.");
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading || checkingStatus) {
    return (
      <div className="min-h-[70vh] bg-[#F2F1EC] flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#00AA6C] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-neutral-600">
            Loading verification status...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-[#F2F1EC] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-3xl border border-neutral-200 p-8 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-[#EAFBF4] text-[#006B43] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-black">
            {isHi ? "अकाउंट सत्यापन (KYC)" : "Account Verification (KYC)"}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600">
            Please sign in first to submit your identity documents and details to Travago Admin for verification.
          </p>
          <Link
            href="/login?redirect=/verify"
            className="inline-block w-full py-3 rounded-full bg-black text-white text-xs sm:text-sm font-bold hover:bg-neutral-800"
          >
            Login / Sign Up →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F2F1EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8 text-black">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Hero */}
        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-extrabold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
              {isHi ? "Travago KYC एवं सत्यापन केंद्र" : "Travago KYC & Identity Verification Center"}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
              {isHi ? "अपना अकाउंट और दस्तावेज़ सत्यापित करें" : "Submit Details for Admin Verification"}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-xl">
              {isHi
                ? "यहाँ दी गई सभी जानकारी और दस्तावेज़ सीधे Travago Admin के ID Verify पैनल में दिखाई देंगे।"
                : "All submitted personal, contact, document, social, and payout details are securely logged directly in the Travago Admin ID Verify console."}
            </p>
          </div>
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-black text-xs font-bold whitespace-nowrap self-start"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {successMsg && (
          <div className="p-4 rounded-2xl bg-[#EAFBF4] border border-[#00AA6C]/40 text-[#004F32] text-xs sm:text-sm font-bold flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#00AA6C] shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Current Application / Verification Status Card */}
        {latestApp && !showForm && (
          <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-100 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={latestApp.profilePhoto || user.profilePhoto || "/images/avatar-default.svg"}
                  alt={latestApp.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-neutral-200"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase ${
                        latestApp.status === "Approved"
                          ? "bg-[#EAFBF4] text-[#006B43]"
                          : latestApp.status === "Rejected"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {latestApp.type.toUpperCase()} • {latestApp.status}
                    </span>
                    {user.isVerified && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Verified Account
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-extrabold text-black mt-1">
                    {latestApp.name}
                    {latestApp.companyOrBrand ? ` — ${latestApp.companyOrBrand}` : ""}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Submitted on {new Date(latestApp.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => loadVerificationStatus()}
                  className="px-4 py-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Refresh Status
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="px-4 py-2 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-bold"
                >
                  Submit Updated Details
                </button>
              </div>
            </div>

            {latestApp.status === "Pending Review" && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
                <Clock className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                <div>
                  <p className="font-bold">Admin Review Pending</p>
                  <p className="mt-0.5 text-amber-800">
                    Your full profile &amp; KYC documents are visible to Travago Admin inside the ID Verify tab. Once approved, your verified badge will activate automatically.
                  </p>
                </div>
              </div>
            )}

            {latestApp.adminNote && (
              <div
                className={`p-4 rounded-2xl border text-xs ${
                  latestApp.status === "Rejected"
                    ? "bg-rose-50 border-rose-200 text-rose-800"
                    : "bg-[#EAFBF4] border-[#00AA6C]/30 text-[#004F32]"
                }`}
              >
                <p className="font-bold">Admin Note:</p>
                <p className="mt-0.5">{latestApp.adminNote}</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1.5">
                <p className="font-extrabold text-neutral-500 uppercase text-[10px]">Contact &amp; Location</p>
                <p><strong>Email:</strong> {latestApp.email}</p>
                <p><strong>Phone:</strong> {latestApp.phone}</p>
                {latestApp.emergencyContact && <p><strong>Emergency Contact:</strong> {latestApp.emergencyContact}</p>}
                <p><strong>City / State:</strong> {latestApp.city}, {latestApp.state}</p>
                {latestApp.address && <p><strong>Address:</strong> {latestApp.address}</p>}
                <p><strong>Languages:</strong> {latestApp.languages}</p>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1.5">
                <p className="font-extrabold text-neutral-500 uppercase text-[10px]">Submitted Documents</p>
                <p><strong>Primary ID:</strong> {latestApp.documentType} ({latestApp.documentNumber})</p>
                {latestApp.secondaryDocType && (
                  <p><strong>Secondary Doc:</strong> {latestApp.secondaryDocType} ({latestApp.secondaryDocNumber})</p>
                )}
                {latestApp.payoutDetails && <p><strong>Payout UPI/Bank:</strong> {latestApp.payoutDetails}</p>}
                {latestApp.websiteOrSocial && <p><strong>Link:</strong> {latestApp.websiteOrSocial}</p>}
                <div className="flex gap-2 pt-1">
                  {latestApp.documentImage && (
                    <a
                      href={latestApp.documentImage}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#006B43] font-bold underline"
                    >
                      View Primary ID Scan →
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Verification Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-xs space-y-8"
          >
            {latestApp && (
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <p className="text-xs font-bold text-neutral-600">
                  Submitting a new verification record for Admin review
                </p>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs font-bold text-neutral-500 hover:text-black"
                >
                  Cancel
                </button>
              </div>
            )}

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Section 1 */}
            <div className="space-y-4">
              <h2 className="text-base font-extrabold text-black flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#00AA6C]" />
                1. Identity &amp; Contact Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Verification Category *
                  </label>
                  <select
                    value={verificationType}
                    onChange={(e) =>
                      setVerificationType(e.target.value as "user" | "creator" | "business" | "planner")
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white font-semibold outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  >
                    <option value="user">User / Traveller ID Verification</option>
                    <option value="creator">Travel Creator / Influencer KYC</option>
                    <option value="business">Business / Hotel / Brand Verification</option>
                    <option value="planner">Trip Planner / Tour Operator Upgrade</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Full Legal Name (As per ID) *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Brand / Company / Stage Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={companyOrBrand}
                    onChange={(e) => setCompanyOrBrand(e.target.value)}
                    placeholder="e.g. Garhwal Trails or @aaravtravels"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Profile Role / Category Title
                  </label>
                  <input
                    type="text"
                    value={operatorType}
                    onChange={(e) => setOperatorType(e.target.value)}
                    placeholder="e.g. Drone Filmmaker / Boutique Resort / Explorer"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Mobile / WhatsApp Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Emergency / Alternate Contact
                  </label>
                  <input
                    type="text"
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="e.g. +91 9811122334 (Family / Office)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Website / Instagram / Portfolio Link
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={websiteOrSocial}
                      onChange={(e) => setWebsiteOrSocial(e.target.value)}
                      placeholder="https://instagram.com/... or website"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                </div>
              </div>

              <ImageUploadField
                label="Applicant Selfie / Profile Photo"
                value={profilePhoto}
                onChange={setProfilePhoto}
              />
            </div>

            {/* Section 2 */}
            <div className="space-y-4 border-t border-neutral-100 pt-6">
              <h2 className="text-base font-extrabold text-black flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#00AA6C]" />
                2. Address, Languages &amp; Background Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    State / UT *
                  </label>
                  <select
                    value={state}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  >
                    {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    list="verify-city-options"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                  <datalist id="verify-city-options">
                    {stateCities.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Full Street Address &amp; PIN Code
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House/Office No, Street, Area, PIN 249201"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Operating Regions / Expertise / Skills
                  </label>
                  <input
                    type="text"
                    value={expertise}
                    onChange={(e) => setExpertise(e.target.value)}
                    placeholder="e.g. Kedarnath, Goa, FPV Drone, Boutique Hospitality"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                  Languages Spoken
                </label>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2.5 rounded-xl border border-neutral-200 bg-[#F2F1EC]/50">
                  {INDIAN_LANGUAGES_LIST.map((lang) => {
                    const active = selectedLangs.includes(lang);
                    return (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => toggleLanguage(lang)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-full transition-colors ${
                          active
                            ? "bg-[#002B11] text-white"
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
                  About / Verification Notes
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Share brief background, business overview, or purpose of verification..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>
            </div>

            {/* Section 3 */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#F2F1EC] border-2 border-dashed border-[#00AA6C]/40 space-y-5">
              <div className="flex items-center gap-2 text-black">
                <FileCheck2 className="w-5 h-5 text-[#00AA6C]" />
                <h2 className="text-base font-extrabold">
                  3. Government ID / Business Documents &amp; Payouts
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Primary ID / Registration Type *
                  </label>
                  <select
                    value={documentType}
                    onChange={(e) => setDocumentType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white font-semibold outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  >
                    <option value="Aadhaar Card">Aadhaar Card</option>
                    <option value="PAN Card">PAN Card</option>
                    <option value="Passport">Indian Passport</option>
                    <option value="Driving License">Driving License</option>
                    <option value="MSME Udyam Registration">MSME Udyam Registration</option>
                    <option value="GSTIN Registration Certificate">GSTIN Registration Certificate</option>
                    <option value="State Tourism Dept Tour Operator License">
                      State Tourism Dept License
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Primary ID / Document Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={documentNumber}
                    onChange={(e) => setDocumentNumber(e.target.value)}
                    placeholder="e.g. 4829 9102 3341 or ABCDE1234F"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
              </div>

              <ImageUploadField
                label="Upload Primary ID / Certificate Scan *"
                value={documentImage}
                onChange={setDocumentImage}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm border-t border-neutral-200/80 pt-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Secondary Supporting Document (Optional)
                  </label>
                  <select
                    value={secondaryDocType}
                    onChange={(e) => setSecondaryDocType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  >
                    <option value="">None</option>
                    <option value="PAN Card">PAN Card</option>
                    <option value="GSTIN Certificate">GSTIN Certificate</option>
                    <option value="MSME Certificate">MSME Udyam Certificate</option>
                    <option value="Bank Passbook / Cancelled Cheque">
                      Bank Passbook / Cancelled Cheque
                    </option>
                    <option value="Mountaineering / Guide Certificate">
                      Mountaineering / Guide Certificate
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    Secondary Document Number
                  </label>
                  <input
                    type="text"
                    value={secondaryDocNumber}
                    onChange={(e) => setSecondaryDocNumber(e.target.value)}
                    placeholder="Optional secondary ID / GSTIN / PAN number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
              </div>

              {secondaryDocType && (
                <ImageUploadField
                  label={`Upload ${secondaryDocType} Scan (Optional)`}
                  value={secondaryDocImage}
                  onChange={setSecondaryDocImage}
                />
              )}

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  UPI ID or Bank Account Details (Optional / For Payouts)
                </label>
                <input
                  type="text"
                  value={payoutDetails}
                  onChange={(e) => setPayoutDetails(e.target.value)}
                  placeholder="e.g. aarav@okhdfcbank or HDFC A/C + IFSC"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-white text-xs sm:text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm sm:text-base transition-colors shadow-md disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Building2 className="w-4 h-4 hidden" />
              <span>
                {submitting
                  ? "Submitting All Verification Details..."
                  : "Submit Verification Details to Admin"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
