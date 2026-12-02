"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  Calendar,
  CheckCircle2,
  Compass,
  Languages,
  Loader2,
  Lock,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Users,
  Utensils,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { trState } from "@/lib/translations";
import { formatCurrency } from "@/lib/slots";
import { TripDayItem } from "@/lib/trips";

interface TripDetail {
  id: string;
  title: string;
  originCity: string;
  destination: string;
  state: string;
  durationDays: number;
  price: number;
  maxGroupSize: number;
  languages: string;
  pickupPoint: string;
  coverImage: string;
  galleryImages: string[];
  summary: string;
  inclusions: string;
  exclusions: string;
  itinerary: TripDayItem[];
  status: string;
  planner: {
    id: string;
    name: string;
    profilePhoto: string;
  };
}

export default function TripDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  const [trip, setTrip] = useState<TripDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activePhoto, setActivePhoto] = useState("");

  // Booking state
  const [startDate, setStartDate] = useState(() => {
    const d = new Date(Date.now() + 7 * 86400000);
    return d.toISOString().split("T")[0];
  });
  const [guests, setGuests] = useState(2);
  const [travelerPhone, setTravelerPhone] = useState("+91 ");
  const [notes, setNotes] = useState("");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState("");

  useEffect(() => {
    const loadTrip = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/trips/${id}`, { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Trip package unavailable.");
          return;
        }
        setTrip(data.trip);
        setActivePhoto(data.trip.coverImage);
      } catch {
        setError("Could not load trip package details.");
      } finally {
        setLoading(false);
      }
    };
    loadTrip();
  }, [id]);

  const handleBookTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError("");

    if (!user) {
      router.push(`/login?redirect=${encodeURIComponent(`/trips/${id}`)}`);
      return;
    }

    setBookingSubmitting(true);
    try {
      const res = await fetch("/api/trip-bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tripId: id,
          startDate,
          guests,
          travelerPhone,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setBookingError(data.error || "Failed to create booking.");
        setBookingSubmitting(false);
        return;
      }

      router.push(
        `/trip-checkout/${data.booking.id}?orderId=${encodeURIComponent(
          data.orderId
        )}&sig=${encodeURIComponent(data.signature)}`
      );
    } catch {
      setBookingError("Network error while reserving trip.");
      setBookingSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#00AA6C]" />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-black">
          {error || "Trip Package Not Found"}
        </h1>
        <p className="text-sm text-neutral-600">
          Only Admin-approved trip packages are visible publicly on Travago.
        </p>
        <Link
          href="/trips"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Trip Packages
        </Link>
      </div>
    );
  }

  const gallery = Array.from(
    new Set([trip.coverImage, ...(trip.galleryImages || [])].filter(Boolean))
  );
  const inclusionsList = trip.inclusions
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const exclusionsList = trip.exclusions
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="bg-[#F2F1EC] min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <Link
          href="/trips"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-700 hover:text-black"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("trips.backToAll", "Back to All Multi-Day Trips")}
        </Link>

        {/* Hero Gallery + Booking Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT COLUMN: Gallery, Overview, Day-by-Day Plan */}
          <div className="lg:col-span-7 space-y-6">
            {/* Title + Route Card */}
            <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#34E0A1] text-black text-xs font-extrabold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t("trips.adminVerifiedTrip", "Admin Verified Trip")}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#002B11] text-white text-xs font-bold">
                  {trip.durationDays} {t("trips.days", "Days")} / {Math.max(1, trip.durationDays - 1)} {t("trips.nights", "Nights")}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F2F1EC] text-black text-xs font-bold">
                  {trState(trip.state, language)}
                </span>
              </div>

              <div>
                <p className="text-sm font-extrabold text-[#006B43] flex items-center gap-1.5 mb-1">
                  <MapPin className="w-4 h-4" />
                  {t("trips.route", "Route:")} {trip.originCity} → {trip.destination}
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-black tracking-tight">
                  {trip.title}
                </h1>
              </div>

              {/* Active Photo + Thumbnails */}
              <div className="space-y-3">
                <div className="h-56 xs:h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200">
                  <img
                    src={activePhoto || trip.coverImage}
                    alt={trip.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {gallery.length > 1 && (
                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {gallery.map((img, i) => (
                      <button
                        key={`${img}-${i}`}
                        type="button"
                        onClick={() => setActivePhoto(img)}
                        className={`w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden border-2 transition-all ${
                          activePhoto === img
                            ? "border-[#00AA6C] scale-105"
                            : "border-neutral-200 opacity-80 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Trip gallery ${i + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <p className="text-base text-neutral-700 leading-relaxed">
                {trip.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-neutral-100 text-xs">
                <div className="p-3 rounded-xl bg-[#F2F1EC]">
                  <p className="font-bold text-neutral-500 uppercase">{t("trips.pickup", "Pickup")}</p>
                  <p className="font-bold text-black mt-0.5">{trip.pickupPoint}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F2F1EC]">
                  <p className="font-bold text-neutral-500 uppercase flex items-center gap-1">
                    <Languages className="w-3.5 h-3.5 text-[#00AA6C]" />
                    {t("trips.languages", "Languages")}
                  </p>
                  <p className="font-bold text-black mt-0.5">{trip.languages}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F2F1EC]">
                  <p className="font-bold text-neutral-500 uppercase flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-[#00AA6C]" />
                    {t("trips.tripPlanner", "Trip Planner")}
                  </p>
                  <p className="font-bold text-black mt-0.5">{trip.planner.name}</p>
                </div>
              </div>
            </div>

            {/* FULL DAY-BY-DAY ITINERARY + PHOTOS */}
            <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#00AA6C]">
                  {t("trips.completeRoute", "Complete Route Breakdown")}
                </span>
                <h2 className="text-2xl font-extrabold text-black mt-1">
                  {isHi
                    ? `सभी ${trip.durationDays} दिनों की यात्रा योजना व तस्वीरें`
                    : `All ${trip.durationDays} Days Itinerary & Daily Photos`}
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  {isHi
                    ? "अपनी सीट कन्फर्म करने से पहले हर दिन का सफर, होटल स्टे, भोजन और तस्वीरों का विवरण देखें।"
                    : "Review each day's journey, overnight accommodation, meals, and destination preview before confirming your seat."}
                </p>
              </div>

              <div className="space-y-5">
                {trip.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-2xl border border-neutral-200 overflow-hidden bg-[#F9F9F6] flex flex-col sm:flex-row"
                  >
                    <div className="sm:w-56 h-48 sm:h-auto shrink-0 bg-neutral-100 relative">
                      <img
                        src={day.photo || trip.coverImage}
                        alt={`Day ${day.day}: ${day.title}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black text-white text-xs font-extrabold">
                        {t("trips.dayWord", "Day")} {day.day}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <h3 className="text-lg font-extrabold text-black">
                          {day.title}
                        </h3>
                        <p className="text-sm text-neutral-700 leading-relaxed">
                          {day.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2 border-t border-neutral-200 text-xs font-semibold text-neutral-700">
                        {day.stay && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-neutral-200">
                            <BedDouble className="w-3.5 h-3.5 text-[#00AA6C]" />
                            {day.stay}
                          </span>
                        )}
                        {day.meals && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-neutral-200">
                            <Utensils className="w-3.5 h-3.5 text-[#00AA6C]" />
                            {day.meals}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-3xl border border-neutral-200 p-6 space-y-3">
                <h3 className="text-base font-extrabold text-[#004F32] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#00AA6C]" />
                  {t("trips.includedPkg", "Included in Package")}
                </h3>
                <ul className="space-y-2 text-sm text-neutral-700">
                  {inclusionsList.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl border border-neutral-200 p-6 space-y-3">
                <h3 className="text-base font-extrabold text-rose-700 flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-rose-600" />
                  {t("trips.notIncluded", "Not Included")}
                </h3>
                <ul className="space-y-2 text-sm text-neutral-700">
                  {exclusionsList.map((exc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR: CLEAN PACKAGE PRICE GRID */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <form
              onSubmit={handleBookTrip}
              className="bg-white rounded-3xl border border-neutral-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.06)] overflow-hidden"
            >
              {/* Top Price Header Grid */}
              <div className="px-6 py-5 bg-gradient-to-r from-[#F6FBF8] to-white border-b border-neutral-200/80 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                    {t("trips.pkgPrice", "Package Price")}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-3xl font-extrabold text-neutral-900 tracking-tight">
                      {formatCurrency(trip.price)}
                    </span>
                    <span className="text-xs font-semibold text-neutral-500">
                      / {t("trips.perTraveller", "per traveller")}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/30 text-[#006B43] text-[11px] font-bold whitespace-nowrap shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
                  {isHi ? "सत्यापित दर" : "Best Price"}
                </span>
              </div>

              <div className="p-6 space-y-4">
                {/* 2-Column Compact Date & Travellers Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide mb-1.5">
                      {t("trips.depDate", "Departure Date")} *
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="date"
                        required
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/50 focus:bg-white text-sm font-medium text-neutral-900 outline-none focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide mb-1.5">
                      {t("trips.guestsCount", "Travellers")} ({isHi ? `अधि. ${trip.maxGroupSize}` : `Max ${trip.maxGroupSize}`}) *
                    </label>
                    <div className="flex items-center justify-between px-2 py-1.5 rounded-xl border border-neutral-300 bg-neutral-50/50">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        disabled={guests <= 1}
                        aria-label="Decrease travellers"
                        className="w-8 h-8 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 cursor-pointer transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-extrabold text-neutral-900 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#00AA6C]" />
                        {guests}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(trip.maxGroupSize, g + 1))}
                        disabled={guests >= trip.maxGroupSize}
                        aria-label="Increase travellers"
                        className="w-8 h-8 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Contact Phone */}
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide mb-1.5">
                    {t("trips.phoneLabel", "Contact Mobile Number")}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      value={travelerPhone}
                      onChange={(e) => setTravelerPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/50 focus:bg-white text-sm text-neutral-900 outline-none focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 transition-all"
                    />
                  </div>
                </div>

                {/* Special Notes */}
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide mb-1.5">
                    {t("trips.notesLabel", "Special Notes (Optional)")}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={isHi ? "भोजन प्राथमिकता या कमरे से जुड़ा कोई अनुरोध..." : "Meal preference or room request..."}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/50 focus:bg-white text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 transition-all resize-none"
                  />
                </div>

                {/* Clean Fare Breakdown Box */}
                <div className="rounded-2xl bg-[#F7F7F5] border border-neutral-200/80 p-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between text-neutral-600 text-xs sm:text-sm">
                    <span>
                      {formatCurrency(trip.price)} × {guests} {isHi ? "यात्री" : `traveller${guests > 1 ? "s" : ""}`}
                    </span>
                    <span className="font-semibold text-neutral-900">
                      {formatCurrency(trip.price * guests)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-extrabold text-neutral-900 text-base pt-2.5 border-t border-neutral-200/90">
                    <span>{t("checkout.totalPayable", "Total Payable (INR)")}</span>
                    <span className="text-lg text-[#006B43]">{formatCurrency(trip.price * guests)}</span>
                  </div>
                </div>

                {bookingError && (
                  <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-xl">
                    {bookingError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={bookingSubmitting}
                  className="w-full py-3.5 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm transition-all shadow-sm hover:shadow cursor-pointer disabled:opacity-60"
                >
                  {bookingSubmitting
                    ? (isHi ? "बुकिंग बन रही है..." : "Creating Reservation...")
                    : user
                    ? (isHi ? "सीट बुक करें व Razorpay से भुगतान करें →" : "Continue to Razorpay Checkout →")
                    : (isHi ? "बुक करने के लिए साइन इन करें →" : "Sign In to Book This Trip →")}
                </button>

                <p className="text-[11px] text-neutral-500 text-center flex items-center justify-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#00AA6C] shrink-0" />
                  <span>
                    {isHi
                      ? "Razorpay सुरक्षित गेटवे • UPI, कार्ड्स और नेटबैंकिंग"
                      : "Powered by Razorpay • UPI, Cards & NetBanking"}
                  </span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
