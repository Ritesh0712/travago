"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  Calendar,
  CheckCircle2,
  Clock,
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
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FAFAFA]">
        <Loader2 className="w-8 h-8 animate-spin text-[#00AA6C]" />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-neutral-900">
          {error || "Trip Package Not Found"}
        </h1>
        <p className="text-sm text-neutral-600">
          Only Admin-approved trip packages are visible publicly on Travago.
        </p>
        <Link
          href="/trips"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 text-white text-sm font-bold"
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
    <div className="bg-[#FAFAFA] min-h-screen pb-20 text-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 space-y-6">
        {/* Clean Top Breadcrumb + Header */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/trips"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {t("trips.backToAll", "Back to All Multi-Day Trips")}
            </Link>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-[#006B43] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
              {t("trips.adminVerifiedTrip", "Admin Verified Trip")}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight font-display">
            {trip.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-neutral-600">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#006B43]">
              <MapPin className="w-4 h-4 shrink-0 text-[#00AA6C]" />
              {trip.originCity} → {trip.destination}
            </span>
            <span className="text-neutral-300 hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-neutral-400" />
              {trip.durationDays} {t("trips.days", "Days")} / {Math.max(1, trip.durationDays - 1)}{" "}
              {t("trips.nights", "Nights")}
            </span>
            <span className="text-neutral-300 hidden sm:inline">•</span>
            <span className="font-medium text-neutral-700">
              {trState(trip.state, language)}
            </span>
          </div>
        </div>

        {/* Main 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT COLUMN: Gallery, Details, Itinerary, Inclusions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Clean Showcase Gallery + Summary Card */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-4 sm:p-5 space-y-4 shadow-2xs">
              <div className="h-60 sm:h-[360px] rounded-xl overflow-hidden bg-neutral-100">
                <img
                  src={activePhoto || trip.coverImage}
                  alt={trip.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {gallery.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {gallery.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActivePhoto(img)}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activePhoto === img
                          ? "border-[#00AA6C] shadow-xs"
                          : "border-transparent opacity-70 hover:opacity-100"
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

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed pt-1">
                {trip.summary}
              </p>

              {/* Clean Horizontal Meta Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-neutral-100 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-400 uppercase tracking-wider text-[10px]">
                      {t("trips.pickup", "Pickup Point")}
                    </p>
                    <p className="font-bold text-neutral-900 mt-0.5">{trip.pickupPoint}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Languages className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-400 uppercase tracking-wider text-[10px]">
                      {t("trips.languages", "Languages")}
                    </p>
                    <p className="font-bold text-neutral-900 mt-0.5">{trip.languages}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Compass className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-neutral-400 uppercase tracking-wider text-[10px]">
                      {t("trips.tripPlanner", "Trip Planner")}
                    </p>
                    <p className="font-bold text-neutral-900 mt-0.5">{trip.planner.name}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Day-by-Day Itinerary */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 sm:p-6 space-y-5 shadow-2xs">
              <div className="border-b border-neutral-100 pb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#00AA6C]">
                  {t("trips.completeRoute", "Complete Route Breakdown")}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900 mt-0.5">
                  {isHi
                    ? `सभी ${trip.durationDays} दिनों की यात्रा योजना`
                    : `${trip.durationDays}-Day Detailed Itinerary`}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                  {isHi
                    ? "हर दिन के सफर, स्टे और भोजन का पूरा विवरण देखें।"
                    : "Review each day's route, stay, and meals before confirming your seat."}
                </p>
              </div>

              <div className="space-y-4">
                {trip.itinerary.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-xl border border-neutral-200/80 overflow-hidden bg-white hover:border-neutral-300 transition-colors flex flex-col sm:flex-row"
                  >
                    <div className="sm:w-48 h-44 sm:h-auto shrink-0 bg-neutral-100 relative">
                      <img
                        src={day.photo || trip.coverImage}
                        alt={`Day ${day.day}: ${day.title}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-neutral-900/90 text-white text-[11px] font-bold">
                        {t("trips.dayWord", "Day")} {day.day}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                          {day.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                          {day.description}
                        </p>
                      </div>

                      {(day.stay || day.meals) && (
                        <div className="flex flex-wrap gap-2 pt-2.5 border-t border-neutral-100 text-xs font-medium text-neutral-700">
                          {day.stay && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-neutral-50 border border-neutral-200/80">
                              <BedDouble className="w-3.5 h-3.5 text-[#00AA6C]" />
                              {day.stay}
                            </span>
                          )}
                          {day.meals && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-neutral-50 border border-neutral-200/80">
                              <Utensils className="w-3.5 h-3.5 text-[#00AA6C]" />
                              {day.meals}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 space-y-3 shadow-2xs">
                <h3 className="text-sm font-extrabold text-[#004F32] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00AA6C]" />
                  {t("trips.includedPkg", "Included in Package")}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                  {inclusionsList.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 space-y-3 shadow-2xs">
                <h3 className="text-sm font-extrabold text-rose-700 flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-rose-500" />
                  {t("trips.notIncluded", "Not Included")}
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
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

          {/* RIGHT SIDEBAR: COMPACT BOOKING CARD (FITS ABOVE THE FOLD) */}
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            <form
              onSubmit={handleBookTrip}
              className="bg-white rounded-2xl border border-neutral-200/90 shadow-[0_8px_28px_rgba(0,0,0,0.06)] overflow-hidden"
            >
              {/* Clean Price Header */}
              <div className="px-5 py-4 bg-gradient-to-r from-emerald-50/70 to-white border-b border-neutral-100 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
                    {t("trips.pkgPrice", "Package Price")}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-tight">
                      {formatCurrency(trip.price)}
                    </span>
                    <span className="text-xs font-medium text-neutral-500">
                      / {t("trips.perTraveller", "per traveller")}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[#006B43] text-[11px] font-bold whitespace-nowrap shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
                  {isHi ? "सर्वोत्तम मूल्य" : "Best Price"}
                </span>
              </div>

              <div className="p-5 space-y-3.5">
                {/* 2-Column Compact Date & Travellers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide mb-1">
                      {isHi ? "प्रस्थान तिथि *" : "Departure Date *"}
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="date"
                        required
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full pl-9 pr-2.5 py-2 rounded-xl border border-neutral-300 bg-neutral-50/50 focus:bg-white text-xs sm:text-sm font-medium text-neutral-900 outline-none focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide mb-1">
                      {isHi ? `यात्री (अधि. ${trip.maxGroupSize})` : `Travellers (Max ${trip.maxGroupSize})`}
                    </label>
                    <div className="flex items-center justify-between px-1.5 py-1 rounded-xl border border-neutral-300 bg-neutral-50/50 h-[38px]">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        disabled={guests <= 1}
                        aria-label="Decrease travellers"
                        className="w-7 h-7 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 cursor-pointer transition-colors"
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
                        className="w-7 h-7 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Contact Phone */}
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide mb-1">
                    {isHi ? "संपर्क मोबाइल नंबर" : "Contact Mobile Number"}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      value={travelerPhone}
                      onChange={(e) => setTravelerPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-300 bg-neutral-50/50 focus:bg-white text-sm text-neutral-900 outline-none focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 transition-all"
                    />
                  </div>
                </div>

                {/* Compact Special Notes */}
                <div>
                  <label className="block text-[11px] font-bold text-neutral-700 uppercase tracking-wide mb-1">
                    {isHi ? "विशेष निर्देश (वैकल्पिक)" : "Special Notes (Optional)"}
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={isHi ? "भोजन प्राथमिकता या कमरे से जुड़ा कोई अनुरोध..." : "Meal preference or room request..."}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-neutral-50/50 focus:bg-white text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 transition-all"
                  />
                </div>

                {/* Compact Fare Summary */}
                <div className="rounded-xl bg-neutral-50 border border-neutral-200/80 px-4 py-3 space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-neutral-600 text-xs">
                    <span>
                      {formatCurrency(trip.price)} × {guests}{" "}
                      {isHi ? "यात्री" : `traveller${guests > 1 ? "s" : ""}`}
                    </span>
                    <span className="font-semibold text-neutral-900">
                      {formatCurrency(trip.price * guests)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-extrabold text-neutral-900 text-sm pt-1.5 border-t border-neutral-200/80">
                    <span>{t("checkout.totalPayable", "Total Payable (INR)")}</span>
                    <span className="text-lg text-[#006B43]">{formatCurrency(trip.price * guests)}</span>
                  </div>
                </div>

                {bookingError && (
                  <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
                    {bookingError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={bookingSubmitting}
                  className="w-full py-3 rounded-xl bg-[#00AA6C] hover:bg-[#00945d] active:bg-[#008251] text-white font-bold text-sm transition-all shadow-sm cursor-pointer disabled:opacity-60"
                >
                  {bookingSubmitting
                    ? (isHi ? "बुकिंग बन रही है..." : "Creating Reservation...")
                    : user
                    ? (isHi ? "Razorpay चेकआउट पर जाएं →" : "Continue to Razorpay Checkout →")
                    : (isHi ? "बुक करने के लिए साइन इन करें →" : "Sign In to Book This Trip →")}
                </button>

                <p className="text-[11px] text-neutral-500 text-center flex items-center justify-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#00AA6C] shrink-0" />
                  <span>
                    {isHi
                      ? "Razorpay सुरक्षित गेटवे • UPI, कार्ड्स और नेटबैंकिंग"
                      : "Secured by Razorpay • UPI, Cards & NetBanking"}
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
