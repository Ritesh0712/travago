"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  Languages as LanguagesIcon,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
  User,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  ALL_INDIAN_STATES_AND_UTS,
  getCitiesForState,
  INDIAN_LANGUAGES_LIST,
} from "@/lib/india-data";
import { ImageUploadField } from "@/components/ImageUploadField";

export default function JoinPlannerPage() {
  const { user, refreshUser } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  // Basic Contact Info
  const [name, setName] = useState(user?.name ?? "");
  const [plannerBrand, setPlannerBrand] = useState("Garhwal High Trails");
  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("+91 ");
  const [password, setPassword] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
  );

  // Operational Info
  const [operatorType, setOperatorType] = useState(
    "Independent Mountain Captain / Trek Leader"
  );
  const [state, setState] = useState("Uttarakhand");
  const [city, setCity] = useState("Rishikesh");
  const [operatingRegions, setOperatingRegions] = useState(
    "Kedarnath, Badrinath, Chopta Tungnath, Valley of Flowers, Haridwar"
  );
  const [selectedLangs, setSelectedLangs] = useState<string[]>([
    "Hindi",
    "English",
    "Garhwali",
  ]);
  const [experienceYears, setExperienceYears] = useState("6");
  const [bio, setBio] = useState(
    "Certified mountain captain and registered Garhwal tour organizer with 6+ years leading high-altitude Char Dham yatras and Chopta-Chandrashila expeditions with medical first-aid support."
  );

  // Document Verification (Admin Reviewed)
  const [documentType, setDocumentType] = useState(
    "MSME Udyam Registration"
  );
  const [documentNumber, setDocumentNumber] = useState("UDYAM-UK-08-0029141");
  const [documentImage, setDocumentImage] = useState(
    "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80"
  );
  const [payoutDetails, setPayoutDetails] = useState(
    "garhwalhightrails@okhdfcbank"
  );

  // UI state
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedApp, setSubmittedApp] = useState<any | null>(null);

  const stateCities = getCitiesForState(state);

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
    setSubmitting(true);

    try {
      const res = await fetch("/api/partner-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "planner",
          name: `${plannerBrand} (Contact: ${name})`,
          email,
          phone,
          password: user ? undefined : password,
          city,
          state,
          languages: selectedLangs.join(", "),
          operatorType,
          expertise: operatingRegions,
          experienceYears: Number(experienceYears),
          bio: `${bio} | Operating Regions: ${operatingRegions}`,
          profilePhoto,
          documentType,
          documentNumber,
          documentImage,
          payoutDetails,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to submit planner application.");
        setSubmitting(false);
        return;
      }

      await refreshUser();
      setSubmittedApp(data.application);
    } catch {
      setError("Network error while submitting operator application.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedApp) {
    return (
      <div className="bg-[#F2F1EC] min-h-[85vh] py-14 px-4 flex items-center justify-center">
        <div className="max-w-xl w-full bg-white rounded-3xl border border-neutral-200 p-8 sm:p-10 shadow-lg text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#EAFBF4] text-[#00AA6C] flex items-center justify-center mx-auto ring-8 ring-[#EAFBF4]/60">
            <ShieldCheck className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">
              Application Under Admin Review
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
              Planner Application Submitted!
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-md mx-auto">
              Thank you, <strong>{name}</strong> from{" "}
              <strong>{plannerBrand}</strong>. Your operator verification document (
              <strong>{documentType}</strong>: {documentNumber}) has been submitted
              for Admin verification.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F2F1EC] border border-neutral-200/80 text-left text-xs space-y-2 text-neutral-700">
            <div className="flex justify-between">
              <span className="font-semibold text-neutral-500">Brand / Operator:</span>
              <span className="font-extrabold text-black">{plannerBrand}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-neutral-500">Contact Person:</span>
              <span className="font-extrabold text-black">{name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-neutral-500">Base Location:</span>
              <span className="font-extrabold text-black">
                {city}, {state}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-neutral-500">Document Type:</span>
              <span className="font-extrabold text-black">{documentType}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-neutral-500">Document Number:</span>
              <span className="font-extrabold text-black">{documentNumber}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#EAFBF4] border border-[#34E0A1]/50 text-xs text-[#004F32] text-left flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#00AA6C]" />
            <p>
              <strong>Admin Verification in Progress:</strong> Our moderation team
              verifies business registrations, mountain safety credentials, and
              payout accounts. Once approved, your account will be upgraded to{" "}
              <strong>Trip Planner</strong>, giving you full access to Planner Studio.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/planner/dashboard"
              className="px-6 py-2.5 rounded-full bg-black text-white text-xs sm:text-sm font-extrabold hover:bg-neutral-800"
            >
              Check Planner Studio Status
            </Link>
            <Link
              href="/trips"
              className="px-6 py-2.5 rounded-full bg-[#F2F1EC] text-black text-xs sm:text-sm font-bold hover:bg-neutral-200"
            >
              Explore Live Trips
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F2F1EC] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Hero */}
        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-10 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#34E0A1] text-black text-xs font-extrabold">
              <Compass className="w-3.5 h-3.5" />
              {isHi ? "Travago India प्लानर नेटवर्क" : "Travago India Planner Network"}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#002B11] text-white text-xs font-bold">
              {isHi ? "व्यवसाय पंजीकरण सत्यापन" : "Business Registration Verification"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight">
            {isHi ? "सत्यापित ट्रिप प्लानर बनने के लिए आवेदन करें" : "Apply to Become a Verified Trip Planner"}
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
            {isHi
              ? "अपने बहु-दिवसीय टूर पैकेज (जैसे केदारनाथ यात्रा, स्पीति 4x4 सर्किट, केरल हाउसबोट) लिस्ट करें और Travago Pay सुरक्षा के साथ यात्रियों से सीधी बुकिंग पाएं।"
              : "List curated multi-day tour packages (e.g. 5-day Kedarnath Yatra, Spiti 4x4 Circuit, Kerala Houseboat Trails), accept direct traveler reservations in INR (₹) with Travago Pay protection, and manage guest rosters. All operators are verified by Admin before publishing."}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[
              { val: "Full Control", lab: "Your Pricing & Stays" },
              { val: "3 to 15 Days", lab: "Multi-Day Circuits" },
              { val: "Direct UPI", lab: "Safe Automated Payouts" },
              { val: "Verified", lab: "Moderated for Quality" },
            ].map((s) => (
              <div
                key={s.lab}
                className="p-3 rounded-2xl bg-[#F2F1EC] text-center border border-neutral-200"
              >
                <p className="text-base font-extrabold text-black">{s.val}</p>
                <p className="text-[11px] text-neutral-600">{s.lab}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-10 shadow-sm space-y-8"
        >
          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Section 1: Agency Brand & Contact Person */}
          <div className="space-y-4">
            <div className="border-b border-neutral-100 pb-2">
              <h2 className="text-lg font-extrabold text-black flex items-center gap-2">
                <User className="w-4 h-4 text-[#00AA6C]" />
                1. Operator Brand &amp; Contact Person
              </h2>
              <p className="text-xs text-neutral-500">
                Official business identity and authorized contact.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Planner / Agency Brand Name *
                </label>
                <input
                  type="text"
                  required
                  value={plannerBrand}
                  onChange={(e) => setPlannerBrand(e.target.value)}
                  placeholder="e.g. Garhwal High Trails"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Authorized Contact Person Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Bisht"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Official Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@garhwalhightrails.in"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Phone / WhatsApp Number (+91) *
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98110 45210"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              {!user && (
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-black mb-1">
                    Create Account Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Operator Classification *
                </label>
                <select
                  value={operatorType}
                  onChange={(e) => setOperatorType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-sm bg-white font-medium outline-none focus:ring-2 focus:ring-[#00AA6C]"
                >
                  <option value="Independent Mountain Captain / Trek Leader">
                    Independent Mountain Captain / Trek Leader
                  </option>
                  <option value="Registered Tour Agency / Local DMC">
                    Registered Tour Agency / Local DMC
                  </option>
                  <option value="Adventure & Ecotourism Operator">
                    Adventure &amp; Ecotourism Operator
                  </option>
                  <option value="Pilgrimage & Sacred Yatra Specialist">
                    Pilgrimage &amp; Sacred Yatra Specialist
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Years Leading Tours in India
                </label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>
            </div>

            <div>
              <ImageUploadField
                label="Brand Logo / Operator Fleet Cover Photo"
                value={profilePhoto}
                onChange={setProfilePhoto}
              />
            </div>
          </div>

          {/* Section 2: Base Location & Operating Circuits */}
          <div className="space-y-4">
            <div className="border-b border-neutral-100 pb-2">
              <h2 className="text-lg font-extrabold text-black flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#00AA6C]" />
                2. Base Headquarters &amp; Operating Circuits
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Headquarter State / UT *
                </label>
                <select
                  value={state}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-sm bg-white font-medium outline-none focus:ring-2 focus:ring-[#00AA6C]"
                >
                  {ALL_INDIAN_STATES_AND_UTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Base City / Operational Hub *
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-sm bg-white font-medium outline-none focus:ring-2 focus:ring-[#00AA6C]"
                >
                  {stateCities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-black mb-1">
                Major Operating Destinations &amp; Routes *
              </label>
              <input
                type="text"
                required
                value={operatingRegions}
                onChange={(e) => setOperatingRegions(e.target.value)}
                placeholder="e.g. Rishikesh, Kedarnath, Chopta, Spiti, Manali, Leh"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-black mb-1.5 flex items-center gap-1.5">
                <LanguagesIcon className="w-3.5 h-3.5 text-[#00AA6C]" />
                Tour Languages Supported by Your Crew *
              </label>
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2.5 rounded-xl border border-neutral-200 bg-[#F2F1EC]/50">
                {INDIAN_LANGUAGES_LIST.map((lang) => {
                  const isSel = selectedLangs.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      className={`text-xs font-bold px-3 py-1 rounded-full transition-colors cursor-pointer ${
                        isSel
                          ? "bg-[#002B11] text-white"
                          : "bg-white text-neutral-700 hover:bg-neutral-200 border border-neutral-200"
                      }`}
                    >
                      {isSel && "✓ "}
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-black mb-1">
                Agency Overview, Fleet &amp; Mountain Stays Setup *
              </label>
              <textarea
                rows={3}
                required
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Describe your vehicles (e.g. 4x4 Innova / AC Tempo Traveller), safety equipment, medical oxygen kit, certified mountain leaders..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>
          </div>

          {/* Section 3: Document Verification (Mandatory for Admin Verification) */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#F2F1EC] border-2 border-dashed border-[#00AA6C]/40 space-y-4">
            <div className="flex items-center gap-2 text-black">
              <FileCheck2 className="w-5 h-5 text-[#00AA6C]" />
              <h2 className="text-base sm:text-lg font-extrabold">
                3. Business Registration &amp; Credential Verification
              </h2>
            </div>
            <p className="text-xs text-neutral-600">
              Admin verifies business registration, MSME, or trek certification
              before granting Trip Planner privileges.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Document / Proof Type *
                </label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white font-medium outline-none focus:ring-2 focus:ring-[#00AA6C]"
                >
                  <option value="MSME Udyam Registration">
                    MSME Udyam Registration Certificate
                  </option>
                  <option value="GSTIN Registration Certificate">
                    GSTIN Registration Certificate (15-Digit)
                  </option>
                  <option value="State Tourism Dept Tour Operator License">
                    State Tourism Department Tour Operator License
                  </option>
                  <option value="Mountaineering Certification (NIM/HMI)">
                    Mountaineering Leader Certification (NIM / HMI / IMF)
                  </option>
                  <option value="Proprietor Aadhaar / PAN">
                    Proprietor Aadhaar Card &amp; PAN Card
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-black mb-1">
                  Registration / Document Number *
                </label>
                <input
                  type="text"
                  required
                  value={documentNumber}
                  onChange={(e) => setDocumentNumber(e.target.value)}
                  placeholder="e.g. UDYAM-UK-08-0029141 or 05AAAAA0000A1Z5"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>
            </div>

            <div>
              <ImageUploadField
                label="Upload / Link Certificate or Registration Scan *"
                value={documentImage}
                onChange={setDocumentImage}
              />
              <div className="mt-2 flex flex-wrap gap-1.5 items-center">
                <span className="text-[11px] font-bold text-neutral-500 mr-1">
                  Demo Document Samples:
                </span>
                {[
                  {
                    name: "Sample MSME Certificate",
                    url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
                  },
                  {
                    name: "Sample GSTIN Scan",
                    url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
                  },
                ].map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => setDocumentImage(preset.url)}
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white hover:bg-neutral-100 border border-neutral-300 text-neutral-700"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-black mb-1">
                Settlement UPI ID or Bank Account Details (for Traveler Payouts) *
              </label>
              <input
                type="text"
                required
                value={payoutDetails}
                onChange={(e) => setPayoutDetails(e.target.value)}
                placeholder="e.g. garhwalhightrails@okhdfcbank or HDFC A/C 502000... (IFSC: HDFC0001234)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs sm:text-sm bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm sm:text-base transition-colors shadow-lg disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>
                {submitting
                  ? "Submitting Application for Verification..."
                  : "Submit Planner Application for Admin Verification"}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-center text-xs text-neutral-500 mt-2">
              By submitting, you certify that your organization meets safety
              standards and government licensing requirements.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
