"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { initiateRazorpayPayment } from "@/lib/razorpay-client";

export default function MarketplaceCheckoutPage() {
  const params = useParams<{ bookingId: string }>();
  const router = useRouter();
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const bookingId = params.bookingId;

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processingRazorpay, setProcessingRazorpay] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId]);

  const fetchBooking = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/marketplace/bookings/${bookingId}`);
      if (!res.ok) {
        setError(
          isHi
            ? "बुकिंग नहीं मिली या अनधिकृत है।"
            : "Booking not found or unauthorized."
        );
        setLoading(false);
        return;
      }
      const data = await res.json();
      setBooking(data.booking);
    } catch (err) {
      console.error("Error fetching booking:", err);
      setError(isHi ? "बुकिंग लोड नहीं हो सकी।" : "Failed to load booking.");
    } finally {
      setLoading(false);
    }
  };

  const handleRazorpayPayment = async () => {
    setError("");
    setProcessingRazorpay(true);
    try {
      await initiateRazorpayPayment({
        bookingType: "marketplace",
        bookingId,
        onSuccess: () => {
          setProcessingRazorpay(false);
          router.push("/marketplace/bookings?success=1");
        },
        onError: (err) => {
          setProcessingRazorpay(false);
          setError(err);
        },
        onDismiss: () => {
          setProcessingRazorpay(false);
        },
      });
    } catch (err: any) {
      setProcessingRazorpay(false);
      setError(err?.message || "Razorpay initiation failed.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center p-8">
        <div className="text-center space-y-3">
          <Loader2 className="w-10 h-10 animate-spin text-[#00AA6C] mx-auto" />
          <p className="text-xs font-bold text-neutral-600">
            {isHi ? "Razorpay चेकआउट लोड हो रहा है..." : "Loading Razorpay Checkout..."}
          </p>
        </div>
      </div>
    );
  }

  if (error && !booking) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-neutral-200 text-center space-y-4">
          <p className="text-sm font-bold text-rose-600">{error || "Booking not found"}</p>
          <Link
            href="/marketplace/bookings"
            className="inline-block px-5 py-2 rounded-full bg-black text-white text-xs font-bold"
          >
            {isHi ? "बुकिंग पर जाएं" : "Go to Bookings"}
          </Link>
        </div>
      </div>
    );
  }

  if (booking?.paymentStatus === "Paid") {
    return (
      <div className="bg-[#FAF9F5] min-h-screen py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-neutral-200 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-black text-black">
            {isHi
              ? "भुगतान कन्फर्म व एस्क्रो लॉक!"
              : "Payment Confirmed & Escrow Locked!"}
          </h1>
          <p className="text-xs text-neutral-600">
            {isHi
              ? `${booking.creator?.displayName} के साथ आपकी बुकिंग कन्फर्म हो गई है। राशि Travago एस्क्रो में सुरक्षित है।`
              : `Your hire with ${booking.creator?.displayName} is confirmed. Funds are safely protected by Travago Escrow.`}
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <Link
              href={`/bookings/ticket/${booking.id}?type=marketplace`}
              target="_blank"
              className="w-full py-3 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white text-xs font-black shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <CreditCard className="w-4 h-4" />
              {isHi
                ? "GST टिकट व चालान डाउनलोड करें (PDF)"
                : "Download GST Ticket & Invoice (PDF)"}
            </Link>
            <Link
              href="/marketplace/bookings"
              className="w-full py-2.5 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800"
            >
              {isHi ? "मेरी बुकिंग देखें" : "View My Bookings"}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const basePrice = Math.round(booking.totalAmount * 0.9);
  const platformFee = booking.totalAmount - basePrice;

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-8 sm:py-12 text-black">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        <Link
          href="/marketplace/bookings"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-700 hover:text-black"
        >
          <ArrowLeft className="w-4 h-4" />
          {isHi ? "बुकिंग सूची पर वापस जाएं" : "Back to Bookings"}
        </Link>

        {/* Header */}
        <div className="text-center max-w-lg mx-auto space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-black uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
            {t("checkout.secureEscrow", "Travago Pay Escrow Guarantee")}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t("checkout.completeHire", "Checkout & Confirm Hire")}
          </h1>
          <p className="text-xs text-neutral-600">
            {isHi
              ? "आपकी राशि Travago एस्क्रो में सुरक्षित रहती है और काम स्वीकृत होने पर ही क्रिएटर को जारी की जाती है।"
              : "Funds are held in secure Travago escrow and released to the creator only after you approve deliverables."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left: Razorpay Only Payment Box */}
          <div className="md:col-span-7 bg-white rounded-3xl border border-neutral-200/90 p-6 sm:p-7 space-y-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3.5">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-black flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#00AA6C]" />
                {isHi ? "Razorpay सुरक्षित भुगतान" : "Razorpay Express Checkout"}
              </h2>
              <span className="text-[11px] font-bold text-[#006B43] bg-[#EAFBF4] px-2.5 py-1 rounded-full flex items-center gap-1">
                <Lock className="w-3 h-3" /> {isHi ? "256-बिट एन्क्रिप्टेड" : "256-Bit Encrypted"}
              </span>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                {error}
              </div>
            )}

            {/* Razorpay Express Gateway Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c2340] to-[#041628] text-white space-y-5 shadow-sm border border-blue-900/40">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0070F3] flex items-center justify-center font-black text-white text-lg shadow-sm shrink-0">
                    ₹
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-blue-300 uppercase tracking-wider">
                      {isHi ? "आधिकारिक गेटवे पार्टनर" : "Official Gateway Partner"}
                    </p>
                    <p className="text-lg font-extrabold text-white flex items-center gap-2">
                      Razorpay Checkout
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-200 border border-blue-400/30 font-semibold">
                        Escrow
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
                  ? "केवल Razorpay के माध्यम से सुरक्षित भुगतान — Google Pay, PhonePe, Paytm, BHIM UPI, Cards, NetBanking व Wallets समर्थित हैं।"
                  : "Pay exclusively via Razorpay Official Checkout supporting Google Pay, PhonePe, Paytm, BHIM UPI, Cards, NetBanking & Wallets."}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { icon: Smartphone, title: "UPI & QR", sub: "GPay, PhonePe" },
                  { icon: CreditCard, title: "Cards", sub: "RuPay, Visa, MC" },
                  { icon: Building2, title: "NetBanking", sub: "50+ Banks" },
                  { icon: Wallet, title: "Wallets", sub: "Paytm, Amazon" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-2.5 rounded-xl bg-white/10 border border-white/10"
                  >
                    <item.icon className="w-4 h-4 text-emerald-300 mb-1" />
                    <p className="text-xs font-bold text-white">{item.title}</p>
                    <p className="text-[10px] text-blue-200/80">{item.sub}</p>
                  </div>
                ))}
              </div>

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
                      ? `Razorpay द्वारा ₹${booking.totalAmount?.toLocaleString("en-IN")} भुगतान करें →`
                      : `Pay ₹${booking.totalAmount?.toLocaleString("en-IN")} with Razorpay →`}
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-600 pt-1">
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#F7F7F5]">
                <ShieldCheck className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">
                    {isHi ? "100% एस्क्रो लॉक" : "100% Escrow Protected"}
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    {isHi
                      ? "डिलीवरी स्वीकृति के बाद ही क्रिएटर पेआउट जारी होता है।"
                      : "Payout releases only after you approve final deliverables."}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#F7F7F5]">
                <Lock className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-neutral-900">
                    {isHi ? "स्वचालित GST चालान" : "Instant GST Invoice"}
                  </p>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    {isHi
                      ? "सफल Razorpay सत्यापन के बाद तुरंत डाउनलोड के लिए उपलब्ध।"
                      : "Generated automatically right after Razorpay verification."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking Summary */}
          <div className="md:col-span-5 bg-white rounded-3xl border border-neutral-200/90 p-6 space-y-5 shadow-xs">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-black">
              {isHi ? "असाइनमेंट सारांश" : "Assignment Summary"}
            </h2>

            <div className="flex items-center gap-3.5 pb-4 border-b border-neutral-100">
              <img
                src={booking.creator?.profileImage || "/images/avatar-default.svg"}
                alt={booking.creator?.displayName}
                className="w-14 h-14 rounded-2xl object-cover border border-neutral-200"
              />
              <div>
                <p className="font-extrabold text-sm text-black">
                  {booking.creator?.displayName}
                </p>
                <p className="text-xs text-neutral-500">
                  {booking.creator?.primaryCategory}
                </p>
                <p className="text-[11px] font-semibold text-neutral-700 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#00AA6C]" />
                  {booking.location}
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-neutral-600">
                <span>{isHi ? "कार्य शीर्षक:" : "Assignment Title:"}</span>
                <strong className="text-black">{booking.title}</strong>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>{isHi ? "निर्धारित तिथि:" : "Scheduled Date:"}</span>
                <strong className="text-black flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#00AA6C]" />
                  {booking.startDate}
                </strong>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F2F1EC] text-xs space-y-1">
              <span className="font-bold text-neutral-700">
                {isHi ? "आवश्यकताएं:" : "Requirements:"}
              </span>
              <p className="text-neutral-600 leading-relaxed">{booking.requirements}</p>
            </div>

            {/* Fee Breakdown */}
            <div className="space-y-2 text-xs pt-3 border-t border-neutral-100">
              <div className="flex items-center justify-between text-neutral-600">
                <span>{isHi ? "क्रिएटर सेवा पैकेज (90%):" : "Creator Service Package (90%):"}</span>
                <span className="font-bold text-black">
                  ₹{basePrice.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>{isHi ? "Travago प्लेटफ़ॉर्म व एस्क्रो (10%):" : "Travago Platform & Escrow (10%):"}</span>
                <span className="font-bold text-black">
                  ₹{platformFee.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-black text-black pt-2 border-t border-neutral-200">
                <span>{isHi ? "कुल देय राशि (INR):" : "Total Amount (INR):"}</span>
                <span className="text-lg text-[#006B43]">
                  ₹{booking.totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
