"use client";

import React, { Suspense, use, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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

type PaymentMethod = "UPI" | "Card" | "NetBanking" | "Wallet";

function TripCheckoutContent({ bookingId }: { bookingId: string }) {
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "";
  const sig = searchParams.get("sig") || "";

  const [booking, setBooking] = useState<TripBookingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [method, setMethod] = useState<PaymentMethod>("UPI");
  const [upiMode, setUpiMode] = useState<"id" | "qr">("id");
  const [upiId, setUpiId] = useState("rohan@okicici");
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [bankCode, setBankCode] = useState("HDFC Bank");
  const [walletName, setWalletName] = useState("Paytm Wallet");
  const [walletPhone, setWalletPhone] = useState("");

  const [paying, setPaying] = useState(false);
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
        setCouponError(data.error || "Invalid promo code.");
        setAppliedCoupon(null);
      } else {
        setAppliedCoupon(data.coupon);
        setPromoInput("");
      }
    } catch {
      setCouponError("Failed to apply promo code.");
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

  useEffect(() => {
    const loadBooking = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/trip-bookings/${bookingId}`);
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Booking not found.");
          return;
        }
        setBooking(data.booking);
      } catch {
        setError("Failed to load booking checkout.");
      } finally {
        setLoading(false);
      }
    };
    loadBooking();
  }, [bookingId]);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setPayError("");
    setPaying(true);

    try {
      const res = await fetch("/api/trip-gateway/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId,
          orderId,
          signature: sig,
          method,
          upiMode,
          upiId,
          cardHolder,
          cardNumber,
          cardExpiry,
          cardCvv,
          bankCode,
          walletName,
          walletPhone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPayError(data.error || "Payment verification failed.");
        setPaying(false);
        return;
      }

      setBooking(data.booking);
      setSuccessTxn(
        data.transaction?.transactionRef ||
          data.booking?.paymentTxnRef ||
          "TRVGO-PAID"
      );
    } catch {
      setPayError("Network error processing payment.");
    } finally {
      setPaying(false);
    }
  };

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
          Back to Trips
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
              Travago Pay Receipt • Confirmed
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-black mt-3">
              Your Multi-Day Trip is Booked!
            </h1>
            <p className="text-sm text-neutral-600 mt-1">
              {booking.trip.title} ({booking.trip.originCity} →{" "}
              {booking.trip.destination})
            </p>
          </div>

          <div className="rounded-2xl bg-[#F2F1EC] p-5 text-left space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-600">Transaction Ref</span>
              <span className="font-extrabold text-black">
                {booking.paymentTxnRef || successTxn}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Departure Date</span>
              <span className="font-bold text-black">{booking.startDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Travellers</span>
              <span className="font-bold text-black">
                {booking.guests} Guest{booking.guests > 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Pickup Point</span>
              <span className="font-bold text-black">
                {booking.trip.pickupPoint}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-neutral-300 text-base">
              <span className="font-extrabold text-black">Amount Paid (INR)</span>
              <span className="font-extrabold text-[#004F32]">
                {formatCurrency(booking.totalAmount)}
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
              Download PDF Ticket &amp; Invoice
            </Link>
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm"
            >
              View in My Trips
            </Link>
            <Link
              href={`/trips/${booking.trip.id}`}
              className="px-6 py-3 rounded-full bg-black text-white font-bold text-sm hover:bg-neutral-800"
            >
              View Trip Itinerary
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F2F1EC] min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Payment Box */}
        <form
          onSubmit={handlePay}
          className="lg:col-span-7 bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#00AA6C] uppercase">
                <Lock className="w-3.5 h-3.5" />
                Travago Pay India Gateway
              </span>
              <h1 className="text-2xl font-extrabold text-black mt-1">
                {t("checkout.completeTrip", "Complete Trip Payment")}
              </h1>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-extrabold">
              {isHi ? "256-बिट सुरक्षित" : "256-Bit Secured"}
            </span>
          </div>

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
              Instant trip booking via Google Pay, PhonePe, Paytm, BHIM UPI, RuPay, Visa, Mastercard, NetBanking &amp; Mobile Wallets.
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
                    ? `Razorpay द्वारा ${formatCurrency(currentPayableAmount)} भुगतान करें`
                    : `Pay ${formatCurrency(currentPayableAmount)} with Razorpay`}
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 my-2 text-neutral-400 text-xs font-bold">
            <div className="flex-1 h-px bg-neutral-200" />
            <span>OR PAY DIRECTLY WITH TRAVAGO PAY</span>
            <div className="flex-1 h-px bg-neutral-200" />
          </div>

          {/* Method Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(
              [
                { id: "UPI", label: "UPI / QR", icon: Smartphone },
                { id: "Card", label: "Card", icon: CreditCard },
                { id: "NetBanking", label: "NetBanking", icon: Building2 },
                { id: "Wallet", label: "Wallets", icon: Wallet },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  method === m.id
                    ? "border-black bg-[#EAFBF4] text-[#004F32]"
                    : "border-neutral-200 hover:border-neutral-400"
                }`}
              >
                <m.icon className="w-4 h-4 mb-1" />
                <p className="text-xs font-extrabold">{m.label}</p>
              </button>
            ))}
          </div>

          {method === "UPI" && (
            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setUpiMode("id")}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    upiMode === "id"
                      ? "bg-black text-white"
                      : "bg-neutral-100 text-neutral-700"
                  }`}
                >
                  Pay via UPI ID
                </button>
                <button
                  type="button"
                  onClick={() => setUpiMode("qr")}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    upiMode === "qr"
                      ? "bg-black text-white"
                      : "bg-neutral-100 text-neutral-700"
                  }`}
                >
                  Instant Scan QR
                </button>
              </div>
              {upiMode === "id" ? (
                <div>
                  <label className="block text-xs font-bold text-black mb-1">
                    Enter UPI ID (GPay, PhonePe, Paytm, BHIM)
                  </label>
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@okicici"
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#F2F1EC] text-center space-y-2">
                  <div className="w-32 h-32 mx-auto rounded-xl bg-white border-2 border-dashed border-black flex items-center justify-center text-xs font-extrabold text-black p-3">
                    TRAVAGO UPI QR ({formatCurrency(booking.totalAmount)})
                  </div>
                  <p className="text-xs text-neutral-600">
                    Simulate instant scan &amp; click Pay below.
                  </p>
                </div>
              )}
            </div>
          )}

          {method === "Card" && (
            <div className="space-y-3">
              <input
                type="text"
                required
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value)}
                placeholder="Cardholder Name"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm"
              />
              <input
                type="text"
                required
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="16-digit Card Number"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm"
                />
                <input
                  type="password"
                  required
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  placeholder="CVV"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm"
                />
              </div>
            </div>
          )}

          {method === "NetBanking" && (
            <div>
              <label className="block text-xs font-bold text-black mb-1">
                Select Indian Bank
              </label>
              <select
                value={bankCode}
                onChange={(e) => setBankCode(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm bg-white"
              >
                <option>HDFC Bank</option>
                <option>ICICI Bank</option>
                <option>State Bank of India (SBI)</option>
                <option>Axis Bank</option>
                <option>Kotak Mahindra Bank</option>
              </select>
            </div>
          )}

          {method === "Wallet" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={walletName}
                onChange={(e) => setWalletName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm bg-white"
              >
                <option>Paytm Wallet</option>
                <option>Amazon Pay</option>
                <option>PhonePe Wallet</option>
              </select>
              <input
                type="tel"
                required
                value={walletPhone}
                onChange={(e) => setWalletPhone(e.target.value)}
                placeholder="10-digit Mobile Number"
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm"
              />
            </div>
          )}

          {payError && (
            <p className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 p-3 rounded-xl">
              {payError}
            </p>
          )}

          <button
            type="submit"
            disabled={paying}
            className="w-full py-3.5 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm transition-colors disabled:opacity-60"
          >
            {paying
              ? (isHi ? "भुगतान सत्यापित हो रहा है..." : "Verifying Payment...")
              : (isHi ? `${formatCurrency(currentPayableAmount)} भुगतान करें और यात्रा कन्फर्म करें` : `Pay ${formatCurrency(currentPayableAmount)} & Confirm Trip`)}
          </button>
        </form>

        {/* Summary Card */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-neutral-200 p-6 space-y-4">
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
              {t("trips.pickup", "Pickup")}: {booking.trip.pickupPoint}
            </p>
          </div>

          {/* Promo Code Box */}
          <div className="pt-3 border-t border-neutral-100 space-y-2">
            <label className="block text-xs font-bold text-neutral-700">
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
              <div className="space-y-1">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder={t("checkout.couponPh", "e.g. TRAVAGO10, YATRA1000")}
                    className="flex-1 px-3 py-2 rounded-xl border border-neutral-300 text-xs font-mono uppercase focus:border-black outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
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
              </div>
            )}
            {couponError && (
              <p className="text-[11px] font-semibold text-rose-600">{couponError}</p>
            )}
          </div>

          <div className="pt-3 border-t border-neutral-200 space-y-1.5">
            <div className="flex justify-between items-center text-xs text-neutral-600">
              <span>{isHi ? "मूल पैकेज किराया" : "Base Package Fare"}</span>
              <span>{formatCurrency(booking.totalAmount)}</span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between items-center text-xs font-bold text-emerald-700">
                <span>{t("checkout.discount", "Promo Discount")} ({appliedCoupon.code})</span>
                <span>-{formatCurrency(appliedCoupon.discount)}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-2 border-t border-neutral-200">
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
