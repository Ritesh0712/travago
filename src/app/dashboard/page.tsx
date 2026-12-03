"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Camera,
  Compass,
  CreditCard,
  ExternalLink,
  ShoppingBag,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { trStatus } from "@/lib/translations";
import { formatCurrency } from "@/lib/slots";
import { ImageUploadField } from "@/components/ImageUploadField";

interface TripBookingItem {
  id: string;
  startDate: string;
  guests: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentTxnRef: string | null;
  trip: {
    id: string;
    title: string;
    originCity: string;
    destination: string;
    durationDays: number;
    pickupPoint: string;
    coverImage: string;
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading, refreshUser } = useAuth();
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  useEffect(() => {
    if (!authLoading && user) {
      if (user.role === "creator" || user.creatorProfileId) {
        router.replace("/creator/dashboard");
      } else if (user.role === "business" || user.businessProfileId) {
        router.replace("/business/dashboard");
      } else if (user.role === "planner") {
        router.replace("/planner/dashboard");
      }
    }
  }, [user, authLoading, router]);

  const [myTripBookings, setMyTripBookings] = useState<TripBookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"trips" | "account">("trips");

  const [accountName, setAccountName] = useState("");
  const [accountPhoto, setAccountPhoto] = useState("");
  const [accountMessage, setAccountMessage] = useState("");

  const loadBookings = useCallback(async () => {
    setLoading(true);
    try {
      const tripRes = await fetch("/api/trip-bookings", { cache: "no-store" });
      if (tripRes.ok) {
        const td = await tripRes.json();
        setMyTripBookings(td.myTripBookings ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadBookings();
      setAccountName(user.name);
      setAccountPhoto(user.profilePhoto);
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading, loadBookings]);

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setAccountMessage("");
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: accountName, profilePhoto: accountPhoto }),
    });
    if (res.ok) {
      setAccountMessage("Account details saved!");
      await refreshUser();
    } else {
      setAccountMessage("Could not update account.");
    }
  };

  if (authLoading || loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-4">
        <div className="h-24 bg-neutral-100 rounded-2xl border border-neutral-200 animate-pulse" />
        <div className="h-72 bg-neutral-100 rounded-2xl border border-neutral-200 animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl border border-neutral-200 p-8 space-y-4 shadow-sm">
          <h1 className="text-2xl font-extrabold text-black">
            Sign In to View Your Dashboard
          </h1>
          <p className="text-sm text-neutral-600">
            Access your booked multi-day trips, creator hires, Travago Pay receipts, and account settings.
          </p>
          <Link
            href="/login?redirect=/dashboard"
            className="inline-block px-7 py-3 rounded-full bg-black text-white font-bold text-sm hover:bg-neutral-800 whitespace-nowrap"
          >
            Login / Sign Up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="bg-[#F2F1EC] rounded-3xl border border-neutral-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={user.profilePhoto || "/images/avatar-default.svg"}
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[#00AA6C]"
          />
          <div>
            <h1 className="text-2xl font-extrabold text-black flex flex-wrap items-center gap-2">
              <span>{isHi ? `नमस्ते, ${user.name}` : `Namaste, ${user.name}`}</span>
              {user.isVerified && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#EAFBF4] text-[#004F32] border border-[#00AA6C]/30 text-[11px] font-black">
                  ✓ ID Verified
                </span>
              )}
            </h1>
            <p className="text-sm text-neutral-600">
              {user.email} &bull;{" "}
              <span className="uppercase font-extrabold text-[#006B43]">
                {user.role}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {user.role === "planner" && (
            <Link
              href="/planner/dashboard"
              className="px-5 py-2.5 rounded-full bg-[#EAFBF4] border border-[#34E0A1] text-[#004F32] text-sm font-extrabold whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4" />
              {isHi ? "प्लानर स्टूडियो खोलें" : "Open Planner Studio"}
            </Link>
          )}
          <Link
            href="/verify"
            className="px-5 py-2.5 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/30 hover:bg-[#d8f7eb] text-[#004F32] text-sm font-extrabold whitespace-nowrap inline-flex items-center gap-1.5"
          >
            <UserCheck className="w-4 h-4 text-[#00AA6C]" />
            {user.isVerified
              ? isHi ? "KYC सत्यापित ✓" : "KYC Verified ✓"
              : isHi ? "ID सत्यापन के लिए भेजें" : "Verify Account / KYC"}
          </Link>
          <Link
            href="/trips"
            className="px-5 py-2.5 rounded-full bg-white border border-neutral-300 hover:border-black text-black text-sm font-bold whitespace-nowrap"
          >
            {isHi ? "यात्राएं देखें" : "Browse Multi-Day Trips"}
          </Link>
          <Link
            href="/creators"
            className="px-5 py-2.5 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white text-sm font-extrabold whitespace-nowrap inline-flex items-center gap-1.5"
          >
            <Camera className="w-4 h-4" />
            {t("creators.hire", "Hire Creators")}
          </Link>
          <Link
            href="/marketplace/bookings"
            className="px-5 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 text-[#34E0A1]" />
            {t("bookings.title", "Marketplace Hires")}
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-neutral-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("trips")}
          className={`px-5 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${
            activeTab === "trips"
              ? "bg-black text-white"
              : "bg-white text-neutral-700 border border-neutral-300 hover:border-black"
          }`}
        >
          {t("home.cardTrips", "My Trips & Yatras")} ({myTripBookings.length})
        </button>

        <Link
          href="/marketplace/bookings"
          className="px-5 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap bg-white text-neutral-700 border border-neutral-300 hover:border-black inline-flex items-center gap-1.5"
        >
          <Camera className="w-4 h-4 text-[#00AA6C]" />
          {isHi ? "क्रिएटर हायर व एस्क्रो" : "Creator Hires & Escrow"}
        </Link>

        <button
          type="button"
          onClick={() => setActiveTab("account")}
          className={`px-5 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${
            activeTab === "account"
              ? "bg-black text-white"
              : "bg-white text-neutral-700 border border-neutral-300 hover:border-black"
          }`}
        >
          {isHi ? "अकाउंट सेटिंग्स" : "Account Settings"}
        </button>
      </div>

      {activeTab === "trips" && (
        <div className="space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold text-black">
              {isHi ? `बुक किए गए टूर पैकेज (${myTripBookings.length})` : `Booked Multi-Day Trip Packages (${myTripBookings.length})`}
            </h2>
            {myTripBookings.length === 0 ? (
              <div className="bg-[#F2F1EC] rounded-2xl border border-neutral-200 p-8 text-center text-sm text-neutral-600 space-y-3">
                <p>No multi-day trip packages booked yet.</p>
                <Link
                  href="/trips"
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#00AA6C] text-white text-xs font-bold hover:bg-[#008f5a]"
                >
                  <Compass className="w-4 h-4" />
                  Browse Curated Trips &amp; Circuits
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {myTripBookings.map((tb) => (
                  <div
                    key={tb.id}
                    className="bg-white rounded-2xl border border-neutral-200 p-5 flex flex-col justify-between gap-4 shadow-xs"
                  >
                    <div className="flex items-start gap-3.5">
                      <img
                        src={tb.trip.coverImage}
                        alt={tb.trip.title}
                        className="w-16 h-16 rounded-xl object-cover border border-neutral-200 shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#EAFBF4] text-[#004F32] text-[11px] font-extrabold">
                            {tb.status}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#F2F1EC] text-black text-[11px] font-bold">
                            {tb.paymentStatus}
                          </span>
                        </div>
                        <Link
                          href={`/trips/${tb.trip.id}`}
                          className="font-extrabold text-black hover:text-[#006B43] line-clamp-1"
                        >
                          {tb.trip.title}
                        </Link>
                        <p className="text-xs text-neutral-600 mt-0.5">
                          {tb.trip.originCity} → {tb.trip.destination} •{" "}
                          {tb.trip.durationDays} Days
                        </p>
                        <p className="text-xs text-neutral-600">
                          Departure: <strong>{tb.startDate}</strong> •{" "}
                          {tb.guests} Guest{tb.guests > 1 ? "s" : ""} •{" "}
                          <strong>{formatCurrency(tb.totalAmount)}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-100">
                      {tb.paymentStatus === "Unpaid" ? (
                        <Link
                          href={`/trip-checkout/${tb.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black text-xs font-extrabold"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          Complete Payment
                        </Link>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/trips/${tb.trip.id}`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            View Day-by-Day Plan
                          </Link>
                          <Link
                            href={`/bookings/ticket/${tb.id}?type=trip`}
                            target="_blank"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white text-xs font-extrabold shadow-2xs"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            PDF Ticket &amp; Invoice
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {activeTab === "account" && (
        <form
          onSubmit={handleSaveAccount}
          className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-5 max-w-xl shadow-xs"
        >
          <h2 className="text-xl font-extrabold text-black flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#00AA6C]" />
            Account Settings
          </h2>

          {accountMessage && (
            <div className="p-3 rounded-xl bg-[#EAFBF4] border border-[#00AA6C]/30 text-sm text-[#004F32] font-semibold">
              {accountMessage}
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-black mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              required
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:border-black"
            />
          </div>

          <ImageUploadField
            label="Profile Photo"
            value={accountPhoto}
            onChange={setAccountPhoto}
            defaultPreview="/images/avatar-default.svg"
          />

          <button
            type="submit"
            className="px-7 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white font-bold text-sm whitespace-nowrap cursor-pointer transition-colors"
          >
            Update Account
          </button>
        </form>
      )}
    </div>
  );
}
