"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  MapPin,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { initiateRazorpayPayment } from "@/lib/razorpay-client";

type PayTab = "UPI" | "Card" | "NetBanking";

export default function MarketplaceCheckoutPage() {
  const params = useParams<{ bookingId: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const bookingId = params.bookingId;

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [processingRazorpay, setProcessingRazorpay] = useState(false);
  const [payTab, setPayTab] = useState<PayTab>("UPI");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [bank, setBank] = useState("HDFC Bank");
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
        setError("Booking not found or unauthorized.");
        setLoading(false);
        return;
      }
      const data = await res.json();
      setBooking(data.booking);
    } catch (err) {
      console.error("Error fetching booking:", err);
      setError("Failed to load booking.");
    } finally {
      setLoading(false);
    }
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setError("");

    try {
      const txnRef = `TRV-MP-${Date.now().toString(36).toUpperCase()}`;

      const res = await fetch(`/api/marketplace/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "Confirmed",
          paymentStatus: "Paid",
          paymentTxnRef: txnRef,
        }),
      });

      if (res.ok) {
        router.push("/marketplace/bookings?success=1");
      } else {
        const d = await res.json();
        setError(d.error || "Payment failed.");
      }
    } catch (err: any) {
      setError(err?.message || "Payment transaction failed.");
    } finally {
      setProcessing(false);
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
          <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-neutral-600">Loading Travago Pay Checkout...</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-neutral-200 text-center space-y-4">
          <p className="text-sm font-bold text-rose-600">{error || "Booking not found"}</p>
          <Link
            href="/marketplace/bookings"
            className="inline-block px-5 py-2 rounded-full bg-black text-white text-xs font-bold"
          >
            Go to Bookings
          </Link>
        </div>
      </div>
    );
  }

  if (booking.paymentStatus === "Paid") {
    return (
      <div className="bg-[#FAF9F5] min-h-screen py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-neutral-200 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-black text-black">Payment Confirmed &amp; Escrow Locked!</h1>
          <p className="text-xs text-neutral-600">
            Your hire with {booking.creator?.displayName} is confirmed. Funds are safely protected by Travago Escrow.
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <Link
              href={`/bookings/ticket/${booking.id}?type=marketplace`}
              target="_blank"
              className="w-full py-3 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white text-xs font-black shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <CreditCard className="w-4 h-4" />
              Download GST Ticket &amp; Invoice (PDF)
            </Link>
            <Link
              href="/marketplace/bookings"
              className="w-full py-2.5 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800"
            >
              View My Bookings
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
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
          {/* Left: Payment Form */}
          <div className="md:col-span-7 bg-white rounded-3xl border border-neutral-200 p-6 sm:p-7 space-y-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-black flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#00AA6C]" />
                {isHi ? "भुगतान का तरीका चुनें" : "Select Payment Method"}
              </h2>
              <span className="text-[11px] font-bold text-neutral-500 flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#00AA6C]" /> {isHi ? "256-बिट एन्क्रिप्टेड" : "256-Bit Encrypted"}
              </span>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                {error}
              </div>
            )}

            {/* Razorpay Express Gateway Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c2340] to-[#041628] text-white space-y-4 shadow-sm border border-blue-900/40">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#0070F3] flex items-center justify-center font-black text-white text-base shadow-sm">
                    ₹
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-blue-300 uppercase tracking-wider">
                      Official Gateway Partner
                    </p>
                    <p className="text-base font-extrabold text-white flex items-center gap-1.5">
                      Razorpay Secure Checkout
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/30 text-blue-200 border border-blue-400/30 font-semibold">
                        Instant
                      </span>
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-blue-200/90 flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  RBI Compliant
                </span>
              </div>

              <p className="text-xs text-blue-100/80 leading-relaxed">
                Pay securely via Google Pay, PhonePe, Paytm, BHIM UPI, RuPay, Visa, Mastercard, NetBanking &amp; Mobile Wallets.
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/90">UPI &amp; QR</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/90">Google Pay</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/90">PhonePe</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/90">Paytm</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/90">RuPay &amp; Cards</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-white/90">NetBanking</span>
              </div>

              <button
                type="button"
                disabled={processingRazorpay}
                onClick={handleRazorpayPayment}
                className="w-full py-3.5 rounded-xl bg-[#0070F3] hover:bg-[#0060df] active:bg-[#0051bc] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-60"
              >
                {processingRazorpay ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Opening Razorpay...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-300" />
                    {isHi
                      ? `Razorpay द्वारा ₹${booking.totalAmount?.toLocaleString("en-IN")} भुगतान करें`
                      : `Pay ₹${booking.totalAmount?.toLocaleString("en-IN")} with Razorpay`}
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 my-1 text-neutral-400 text-xs font-bold">
              <div className="flex-1 h-px bg-neutral-200" />
              <span>OR PAY DIRECTLY WITH TRAVAGO PAY</span>
              <div className="flex-1 h-px bg-neutral-200" />
            </div>

            {/* Payment Tabs */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "UPI" as PayTab, label: "UPI / QR", icon: Smartphone },
                { id: "Card" as PayTab, label: "RuPay & Cards", icon: CreditCard },
                { id: "NetBanking" as PayTab, label: "NetBanking", icon: Building2 },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPayTab(tab.id)}
                  className={`py-2.5 px-3 rounded-2xl border text-xs font-extrabold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    payTab === tab.id
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 bg-[#F2F1EC] text-neutral-700 hover:bg-white"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handlePay} className="space-y-4 text-xs">
              {payTab === "UPI" && (
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-[#EAFBF4] border border-[#00AA6C]/30 text-center space-y-2">
                    <p className="font-extrabold text-[#004F32]">
                      Instant UPI Payment (Zero Convenience Fee)
                    </p>
                    <p className="text-[11px] text-neutral-600">
                      Supports Google Pay, PhonePe, Paytm, BHIM &amp; all Indian UPI apps.
                    </p>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">
                      Enter UPI ID / VPA
                    </label>
                    <input
                      type="text"
                      required
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="e.g. yourname@okhdfcbank"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black"
                    />
                  </div>
                </div>
              )}

              {payTab === "Card" && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      required
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="Name on card"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] font-semibold outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="XXXX XXXX XXXX XXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] font-semibold outline-none focus:border-black"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Expiry (MM/YY)
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] font-semibold outline-none focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        required
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="•••"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] font-semibold outline-none focus:border-black"
                      />
                    </div>
                  </div>
                </div>
              )}

              {payTab === "NetBanking" && (
                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">
                      Select Bank
                    </label>
                    <select
                      value={bank}
                      onChange={(e) => setBank(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F2F1EC] font-semibold outline-none focus:border-black"
                    >
                      <option value="HDFC Bank">HDFC Bank</option>
                      <option value="State Bank of India">State Bank of India (SBI)</option>
                      <option value="ICICI Bank">ICICI Bank</option>
                      <option value="Axis Bank">Axis Bank</option>
                      <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                      <option value="Punjab National Bank">Punjab National Bank</option>
                    </select>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={processing}
                className="w-full py-3.5 rounded-full bg-black hover:bg-neutral-800 text-white font-black text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm mt-4"
              >
                {processing
                  ? "Processing via Travago Pay..."
                  : `Pay ₹${booking.totalAmount.toLocaleString("en-IN")} via Travago Pay`}
              </button>
            </form>
          </div>

          {/* Right: Booking Summary */}
          <div className="md:col-span-5 bg-white rounded-3xl border border-neutral-200 p-6 space-y-5 shadow-xs">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-black">
              Assignment Summary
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
                <span>Assignment Title:</span>
                <strong className="text-black">{booking.title}</strong>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>Scheduled Date:</span>
                <strong className="text-black">{booking.startDate}</strong>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F2F1EC] text-xs space-y-1">
              <span className="font-bold text-neutral-700">Requirements:</span>
              <p className="text-neutral-600 leading-relaxed">{booking.requirements}</p>
            </div>

            {/* Fee Breakdown */}
            <div className="space-y-2 text-xs pt-3 border-t border-neutral-100">
              <div className="flex items-center justify-between text-neutral-600">
                <span>Creator Service Package (90%):</span>
                <span className="font-bold text-black">
                  ₹{basePrice.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-600">
                <span>Travago Platform &amp; Escrow (10%):</span>
                <span className="font-bold text-black">
                  ₹{platformFee.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-black text-black pt-2 border-t border-neutral-200">
                <span>Total Amount (INR):</span>
                <span className="text-[#006B43]">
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
