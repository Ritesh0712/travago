"use client";

import React, { Suspense, use, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
  Tag,
  Users,
  Wallet,
} from "lucide-react";
import { formatCurrency } from "@/lib/slots";
import { initiateRazorpayPayment } from "@/lib/razorpay-client";
import { useLanguage } from "@/context/LanguageContext";

interface TripBookingDetail {
  id: string;
  startDate: string;
  guests: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentTxnRef?: string | null;
  paymentMethod?: string | null;
  trip: {
    id: string;
    title: string;
    originCity: string;
    destination: string;
    durationDays: number;
    pickupPoint: string;
    coverImage: string;
    planner: {
      name: string;
      email?: string;
    };
  };
}

function TripCheckoutContent({ bookingId }: { bookingId: string }) {
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  const [booking, setBooking] = useState<TripBookingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processingRazorpay, setProcessingRazorpay] = useState(false);
  const [payError, setPayError] = useState("");
  const [successTxn, setSuccessTxn] = useState<string | null>(null);

  // Promo Code State
  const [promoInput, setPromoInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    finalAmount: number;
    message: string;
  } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponError, setCouponError] = useState("");

  useEffect(() => {
    const loadBooking = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/trip-bookings/${bookingId}`);
        const data = await res.json();
        if (!res.ok) {
          setError(
            data.error ||
              (isHi ? "बुकिंग नहीं मिली।" : "Booking not found.")
          );
          return;
        }
        setBooking(data.booking);
      } catch {
        setError(
          isHi
            ? "बुकिंग चेकआउट लोड करने में समस्या आई।"
            : "Failed to load booking checkout."
        );
      } finally {
        setLoading(false);
      }
    };
    loadBooking();
  }, [bookingId, isHi]);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim() || !booking) return;
    setCouponLoading(true);
    setCouponError("");
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: promoInput.trim(),
          amount: booking.totalAmount,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponError(
          data.error ||
            (isHi ? "अमान्य प्रोमो कोड।" : "Invalid promo code.")
        );
        setAppliedCoupon(null);
      } else {
        setAppliedCoupon(data.coupon);
        setPromoInput("");
      }
    } catch {
      setCouponError(
        isHi ? "प्रोमो कोड लागू नहीं हो सका।" : "Failed to apply promo code."
      );
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError("");
  };

  const currentPayableAmount = appliedCoupon
    ? appliedCoupon.finalAmount
    : booking?.totalAmount || 0;

  const handleRazorpayPayment = async () => {
    setPayError("");
    setProcessingRazorpay(true);
    try {
      await initiateRazorpayPayment({
        bookingType: "trip",
        bookingId,
        couponCode: appliedCoupon?.code,
        onSuccess: (data) => {
          setProcessingRazorpay(false);
          if (data.booking) {
            setBooking(data.booking);
          }
          setSuccessTxn(
            data.transactionRef ||
              data.booking?.paymentTxnRef ||
              "TRVGO-RZP-PAID"
          );
        },
        onError: (err) => {
          setProcessingRazorpay(false);
          setPayError(err);
        },
        onDismiss: () => {
          setProcessingRazorpay(false);
        },
      });
    } catch (err: any) {
      setProcessingRazorpay(false);
      setPayError(err?.message || "Razorpay initiation failed.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#00AA6C]" />
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-lg font-extrabold text-black">{error}</p>
        <Link
          href="/trips"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          {isHi ? "यात्रा पैकेज पर वापस जाएं" : "Back to Trips"}
        </Link>
      </div>
    );
  }

  if (booking.paymentStatus === "Paid" || successTxn) {
    return (
      <div className="bg-[#F2F1EC] min-h-[80vh] py-12 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-neutral-200 p-8 text-center space-y-6 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#EAFBF4] text-[#00AA6C] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-[#34E0A1] text-black text-xs font-extrabold">
              {isHi
                ? "Razorpay रसीद • कन्फर्म"
                : "Razorpay Receipt • Confirmed"}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-black mt-3">
              {isHi
                ? "आपकी बहु-दिवसीय यात्रा बुक हो गई है!"
                : "Your Multi-Day Trip is Booked!"}
            </h1>
            <p className="text-sm text-neutral-600 mt-1">
              {booking.trip.title} ({booking.trip.originCity} →{" "}
              {booking.trip.destination})
            </p>
          </div>

          <div className="rounded-2xl bg-[#F2F1EC] p-5 text-left space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-600">
                {isHi ? "लेन-देन संदर्भ" : "Transaction Ref"}
              </span>
              <span className="font-extrabold text-black font-mono">
                {booking.paymentTxnRef || successTxn}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">
                {isHi ? "प्रस्थान तिथि" : "Departure Date"}
              </span>
              <span className="font-bold text-black">{booking.startDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">
                {isHi ? "यात्री" : "Travellers"}
              </span>
              <span className="font-bold text-black">
                {booking.guests}{" "}
                {isHi
                  ? "यात्री"
                  : `Guest${booking.guests > 1 ? "s" : ""}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">
                {t("trips.pickup", "Pickup Point")}
              </span>
              <span className="font-bold text-black">
                {booking.trip.pickupPoint}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-neutral-300 text-base">
              <span className="font-extrabold text-black">
                {isHi ? "भुगतान की गई राशि (INR)" : "Amount Paid (INR)"}
              </span>
              <span className="font-extrabold text-[#004F32]">
                {formatCurrency(currentPayableAmount || booking.totalAmount)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={`/bookings/ticket/${booking.id}?type=trip`}
              target="_blank"
              className="px-6 py-3 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white font-extrabold text-sm shadow-sm inline-flex items-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              {isHi
                ? "PDF टिकट व चालान डाउनलोड करें"
                : "Download PDF Ticket & Invoice"}
            </Link>
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm"
            >
              {isHi ? "मेरी यात्राएं देखें" : "View in My Trips"}
            </Link>
            <Link
              href={`/trips/${booking.trip.id}`}
              className="px-6 py-3 rounded-full bg-black text-white font-bold text-sm hover:bg-neutral-800"
            >
              {isHi ? "यात्रा कार्यक्रम देखें" : "View Trip Itinerary"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F2F1EC] min-h-screen py-8 sm:py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-5">
        <Link
          href={`/trips/${booking.trip.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-700 hover:text-black"
        >
          <ArrowLeft className="w-4 h-4" />
          {isHi ? "यात्रा विवरण पर वापस जाएं" : "Back to Trip Details"}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT: RAZORPAY-ONLY CHECKOUT */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-neutral-200/90 p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00AA6C] uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5" />
                  {isHi ? "Razorpay आधिकारिक गेटवे" : "Razorpay Official Gateway"}
                </span>
                <h1 className="text-2xl font-extrabold text-black mt-1">
                  {t("checkout.completeTrip", "Complete Trip Payment")}
                </h1>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-extrabold shrink-0">
                {isHi ? "256-बिट सुरक्षित" : "256-Bit Secured"}
              </span>
            </div>

            {/* Razorpay Main Payment Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c2340] to-[#041628] text-white space-y-5 shadow-sm border border-blue-900/40">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0070F3] flex items-center justify-center font-black text-white text-lg shadow-sm shrink-0">
                    ₹
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-blue-300 uppercase tracking-wider">
                      {isHi ? "सत्यापित पेमेंट पार्टनर" : "Verified Payment Partner"}
                    </p>
                    <p className="text-lg font-extrabold text-white flex items-center gap-2">
                      Razorpay Checkout
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-200 border border-blue-400/30 font-semibold">
                        Instant
                      </span>
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-blue-200/90 flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  RBI Compliant
                </span>
              </div>

              <p className="text-xs text-blue-100/85 leading-relaxed">
                {isHi
                  ? "Razorpay के सुरक्षित चेकआउट के अंदर Google Pay, PhonePe, Paytm, BHIM UPI, RuPay/Visa कार्ड, NetBanking या मोबाइल वॉलेट से तुरंत भुगतान करें।"
                  : "Complete your booking securely inside Razorpay Checkout using UPI Apps (GPay, PhonePe, Paytm), Cards, NetBanking, or Indian Wallets."}
              </p>

              {/* Visual Payment Methods Supported Inside Razorpay */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {[
                  { icon: Smartphone, title: "UPI & QR", sub: "GPay, PhonePe" },
                  { icon: CreditCard, title: "Cards", sub: "RuPay, Visa, MC" },
                  { icon: Building2, title: "NetBanking", sub: "50+ Indian Banks" },
                  { icon: Wallet, title: "Wallets", sub: "Paytm, Amazon" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-2.5 rounded-xl bg-white/10 border border-white/10 text-left"
                  >
                    <item.icon className="w-4 h-4 text-emerald-300 mb-1" />
                    <p className="text-xs font-bold text-white">{item.title}</p>
                    <p className="text-[10px] text-blue-200/80">{item.sub}</p>
                  </div>
                ))}
              </div>

              {payError && (
                <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-xs font-bold text-rose-100">
                  {payError}
                </div>
              )}

              <button
                type="button"
                disabled={processingRazorpay}
                onClick={handleRazorpayPayment}
                className="w-full py-4 rounded-xl bg-[#0070F3] hover:bg-[#0060df] active:bg-[#0051bc] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-60"
              >
                {processingRazorpay ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {isHi ? "Razorpay खुल रहा है..." : "Opening Razorpay Checkout..."}
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-300" />
                    {isHi
                      ? `Razorpay द्वारा ${formatCurrency(currentPayableAmount)} भुगतान करें →`
                      : `Pay ${formatCurrency(currentPayableAmount)} with Razorpay →`}
                  </>
                )}
              </button>
            </div>

            {/* Escrow & Protection Footnote */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-600 pt-1">
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#F7F7F5]">
                <ShieldCheck className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">
                    {isHi ? "एस्क्रो सुरक्षा गारंटी" : "Escrow Protection Guarantee"}
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    {isHi
                      ? "भुगतान सीधे सुरक्षित एस्क्रो में रहता है और तुरंत कन्फर्मेशन टिकट मिलता है।"
                      : "Instant confirmed booking & GST ticket generated immediately upon verification."}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#F7F7F5]">
                <Lock className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">
                    {isHi ? "केवल सत्यापित Razorpay गेटवे" : "PCI-DSS Verified Gateway"}
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    {isHi
                      ? "कोई मैन्युअल पेमेंट नहीं — आपका कार्ड व UPI विवरण 100% एन्क्रिप्टेड रहता है।"
                      : "End-to-end encrypted directly by Razorpay with zero manual card storage."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: SUMMARY & COUPON CARD */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-neutral-200/90 p-6 space-y-5 shadow-xs lg:sticky lg:top-24">
            <img
              src={booking.trip.coverImage}
              alt={booking.trip.title}
              className="w-full h-44 object-cover rounded-2xl border border-neutral-100"
            />
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#006B43]">
                <ShieldCheck className="w-3.5 h-3.5" />
                {booking.trip.originCity} → {booking.trip.destination}
              </span>
              <h2 className="text-lg font-extrabold text-black mt-1">
                {booking.trip.title}
              </h2>
            </div>

            <div className="space-y-2 text-xs text-neutral-700 pt-2 border-t border-neutral-100">
              <p className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#00AA6C]" />
                {isHi ? "प्रस्थान:" : "Departure:"} <strong>{booking.startDate}</strong> ({booking.trip.durationDays}{" "}
                {t("trips.days", "Days")})
              </p>
              <p className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#00AA6C]" />
                {isHi ? "यात्री:" : "Guests:"} <strong>{booking.guests}</strong>
              </p>
              <p className="text-neutral-600">
                {t("trips.pickup", "Pickup")}: <strong>{booking.trip.pickupPoint}</strong>
              </p>
            </div>

            {/* Promo Code Box */}
            <div className="pt-3 border-t border-neutral-100 space-y-2">
              <label className="flex items-center gap-1.5 text-xs font-bold text-neutral-700">
                <Tag className="w-3.5 h-3.5 text-[#00AA6C]" />
                {t("checkout.couponCode", "Have a Promo Code / Coupon?")}
              </label>
              {appliedCoupon ? (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 flex items-center justify-between">
                  <div>
                    <span className="font-mono font-extrabold text-xs text-emerald-900">
                      {appliedCoupon.code}
                    </span>
                    <p className="text-[11px] text-emerald-700">
                      {appliedCoupon.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="text-xs font-bold text-rose-600 hover:text-rose-800 cursor-pointer"
                  >
                    {t("checkout.remove", "Remove")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      placeholder={t("checkout.couponPh", "e.g. TRAVAGO10, YATRA1000")}
                      className="flex-1 px-3 py-2 rounded-xl border border-neutral-300 text-xs font-mono uppercase focus:border-black outline-none"
                    />
                    <button
                      type="submit"
                      disabled={couponLoading || !promoInput.trim()}
                      className="px-4 py-2 rounded-xl bg-neutral-900 text-white text-xs font-bold hover:bg-black disabled:opacity-50 cursor-pointer"
                    >
                      {couponLoading ? "..." : t("checkout.apply", "Apply")}
                    </button>
                  </div>
                  <p className="text-[10px] text-neutral-400">
                    {isHi ? (
                      <>कूपन आज़माएं: <strong>TRAVAGO10</strong> (10% छूट) या <strong>YATRA1000</strong> (₹1,000 की छूट)</>
                    ) : (
                      <>Try <strong>TRAVAGO10</strong> (10% off) or <strong>YATRA1000</strong> (Flat ₹1,000 off)</>
                    )}
                  </p>
                </form>
              )}
              {couponError && (
                <p className="text-[11px] font-semibold text-rose-600">{couponError}</p>
              )}
            </div>

            <div className="pt-3 border-t border-neutral-200 space-y-2">
              <div className="flex justify-between items-center text-xs text-neutral-600">
                <span>{isHi ? "मूल पैकेज किराया" : "Base Package Fare"}</span>
                <span className="font-semibold text-neutral-900">{formatCurrency(booking.totalAmount)}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between items-center text-xs font-bold text-emerald-700">
                  <span>{t("checkout.discount", "Promo Discount")} ({appliedCoupon.code})</span>
                  <span>-{formatCurrency(appliedCoupon.discount)}</span>
                </div>
              )}
              <div className="flex justify-between items-center pt-2.5 border-t border-neutral-200">
                <span className="text-sm font-bold text-neutral-900">
                  {t("checkout.totalPayable", "Total Payable Amount")}
                </span>
                <span className="text-2xl font-black text-[#006B43]">
                  {formatCurrency(currentPayableAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TripCheckoutPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = use(params);
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#00AA6C]" />
        </div>
      }
    >
      <TripCheckoutContent bookingId={bookingId} />
    </Suspense>
  );
}
