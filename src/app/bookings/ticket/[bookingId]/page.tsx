"use client";

import React, { Suspense, use, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  HelpCircle,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Printer,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { formatCurrency } from "@/lib/slots";
import { TravagoLogo } from "@/components/TravagoLogo";
import { useLanguage } from "@/context/LanguageContext";
import { trStatus } from "@/lib/translations";
import {
  DEFAULT_PLATFORM_SETTINGS,
  PlatformSettings,
} from "@/lib/platform-settings-types";

function TicketContent({ bookingId }: { bookingId: string }) {
  const { language, t } = useLanguage();
  const isHi = language === "hi";
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "trip"; // "trip" | "marketplace"

  const [booking, setBooking] = useState<any>(null);
  const [settings, setSettings] = useState<PlatformSettings>(
    DEFAULT_PLATFORM_SETTINGS
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookingAndSettings = async () => {
      setLoading(true);
      try {
        const endpoint =
          type === "marketplace"
            ? `/api/marketplace/bookings/${bookingId}`
            : `/api/trip-bookings/${bookingId}`;
        const [res, settingsRes] = await Promise.all([
          fetch(endpoint),
          fetch("/api/settings", { cache: "no-store" }),
        ]);
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Booking details not found.");
          return;
        }
        setBooking(data.booking);
        if (settingsRes.ok) {
          const settingsJson = await settingsRes.json();
          if (settingsJson.settings) {
            setSettings((prev) => ({ ...prev, ...settingsJson.settings }));
          }
        }
      } catch {
        setError("Failed to load booking ticket.");
      } finally {
        setLoading(false);
      }
    };
    fetchBookingAndSettings();
  }, [bookingId, type]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-9 h-9 animate-spin text-[#00AA6C]" />
        <p className="text-sm font-bold text-neutral-600">Generating Travago GST Ticket &amp; Invoice...</p>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center">
        <div className="bg-white rounded-3xl border border-neutral-200 p-8 space-y-4 shadow-sm">
          <p className="text-rose-600 font-bold">{error || "Unable to display ticket."}</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-black text-white text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const isTrip = type !== "marketplace";
  const title = isTrip ? booking.trip?.title : booking.title;
  const destination = isTrip
    ? `${booking.trip?.originCity} → ${booking.trip?.destination}`
    : booking.location;
  const startDate = booking.startDate;
  const totalAmount = booking.totalAmount || 0;
  const discountAmount = booking.discountAmount || 0;
  const baseFare = totalAmount + discountAmount;
  const gstRate = isTrip
    ? Number(settings.tripGstRate ?? 5)
    : Number(settings.creatorGstRate ?? 18);
  const gstAmount = Math.round((totalAmount * gstRate) / (100 + gstRate));
  const netAmount = totalAmount - gstAmount;
  const txnRef = booking.paymentTxnRef || `TRV-TXN-${booking.id.slice(-8).toUpperCase()}`;

  return (
    <div className="min-h-screen bg-neutral-100/80 py-8 px-4 sm:px-6 print:bg-white print:py-0 print:px-0">
      {/* Action Bar (Hidden when printing) */}
      <div className="max-w-4xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/marketplace/bookings"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-neutral-200 text-xs font-bold text-neutral-700 hover:text-black hover:border-black transition-colors shadow-2xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t("bookings.back", "Back to Bookings")}
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white text-xs font-extrabold shadow-sm transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            {t("invoice.printTicket", "Print / Save PDF Ticket")}
          </button>
        </div>
      </div>

      {/* Main Ticket & Invoice Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-neutral-200/90 shadow-md overflow-hidden print:border-none print:shadow-none print:rounded-none">
        {/* Ticket Header & Company Meta */}
        <div className="bg-neutral-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-800">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <TravagoLogo variant="light" showTagline={false} />
              <span className="px-2.5 py-0.5 rounded-full bg-[#00AA6C] text-black text-[10px] font-black uppercase tracking-wider">
                {t("invoice.confirmedPass", "Confirmed Pass")}
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              {settings.platformName} &bull; GSTIN: <strong>{settings.gstin}</strong>
            </p>
            <p className="text-[11px] text-neutral-500">
              HSN/SAC: {isTrip ? (isHi ? "998553 (टूर पैकेज)" : "998553 (Tour Packages)") : (isHi ? "998311 (मीडिया व क्रिएटर सेवाएं)" : "998311 (Media & Creator Services)")} &bull; {settings.headquarters}
            </p>
          </div>

          <div className="text-left sm:text-right space-y-1">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest block">
              {isHi ? "बुकिंग रेफरेंस नंबर" : "Booking Ref Number"}
            </span>
            <span className="text-lg font-mono font-black text-[#34E0A1] tracking-wider">
              {booking.id.toUpperCase()}
            </span>
            <p className="text-[11px] text-neutral-400">
              {isHi ? "जारी तिथि:" : "Issued:"} {new Date(booking.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}
            </p>
          </div>
        </div>

        {/* Boarding Pass Middle Hero */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-emerald-50/50 via-white to-teal-50/40 border-b border-neutral-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold uppercase">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
                {isTrip ? t("invoice.tourPass", "Multi-Day Tour Boarding Pass") : t("invoice.creatorPass", "Creator Escrow Booking Pass")}
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-neutral-900 tracking-tight">
                {title}
              </h1>
              <p className="text-sm font-semibold text-neutral-600 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#00AA6C] shrink-0" />
                {destination}
              </p>
            </div>

            {/* Simulated Verified QR Code */}
            <div className="flex md:justify-end">
              <div className="p-3 bg-white rounded-2xl border-2 border-dashed border-neutral-300 text-center space-y-1.5 shadow-2xs">
                {/* SVG QR Pattern */}
                <svg
                  className="w-24 h-24 mx-auto text-neutral-900"
                  viewBox="0 0 100 100"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="30" height="30" rx="3" />
                  <rect x="70" width="30" height="30" rx="3" />
                  <rect y="70" width="30" height="30" rx="3" />
                  <rect x="10" y="10" width="10" height="10" fill="white" />
                  <rect x="80" y="10" width="10" height="10" fill="white" />
                  <rect x="10" y="80" width="10" height="10" fill="white" />
                  <circle cx="50" cy="50" r="14" fill="#00AA6C" />
                  <rect x="42" y="18" width="6" height="12" />
                  <rect x="42" y="70" width="6" height="14" />
                  <rect x="18" y="44" width="12" height="6" />
                  <rect x="70" y="44" width="14" height="6" />
                </svg>
                <span className="text-[10px] font-mono font-bold text-neutral-500 uppercase block">
                  {t("invoice.verifiedQR", "Scan to Verify")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Travel & Passenger Details */}
        <div className="p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-b border-neutral-200 text-xs">
          <div>
            <p className="text-neutral-400 font-bold uppercase tracking-wider text-[10px] mb-1">
              {isHi ? "प्रस्थान / प्रारंभ तिथि" : "Start / Departure Date"}
            </p>
            <p className="text-sm font-extrabold text-neutral-900 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#00AA6C]" />
              {startDate}
            </p>
          </div>

          <div>
            <p className="text-neutral-400 font-bold uppercase tracking-wider text-[10px] mb-1">
              {isTrip ? (isHi ? "यात्रियों की संख्या" : "Party Size") : (isHi ? "बुकिंग प्रकार" : "Booking Type")}
            </p>
            <p className="text-sm font-extrabold text-neutral-900 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#00AA6C]" />
              {isTrip ? `${booking.guests} ${isHi ? "यात्री" : `Traveller${booking.guests > 1 ? "s" : ""}`}` : booking.bookingType || "Direct"}
            </p>
          </div>

          <div>
            <p className="text-neutral-400 font-bold uppercase tracking-wider text-[10px] mb-1">
              {isHi ? "भुगतान स्थिति" : "Payment Status"}
            </p>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {trStatus(booking.paymentStatus, language)}
            </span>
          </div>

          <div>
            <p className="text-neutral-400 font-bold uppercase tracking-wider text-[10px] mb-1">
              {isHi ? "पेमेंट रेफरेंस / गेटवे" : "Payment Ref / Gateway"}
            </p>
            <p className="font-mono font-bold text-neutral-800 truncate" title={txnRef}>
              {txnRef}
            </p>
          </div>
        </div>

        {/* Pickup & Organizer Contacts */}
        <div className="p-6 sm:p-8 bg-neutral-50/60 grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-neutral-200 text-xs">
          <div className="space-y-1">
            <p className="font-bold text-neutral-500 uppercase tracking-wider text-[10px]">
              {isHi ? "रिपोर्टिंग / पिकअप स्थान" : "Reporting / Pickup Station"}
            </p>
            <p className="font-bold text-neutral-900 text-sm">
              {isTrip ? booking.trip?.pickupPoint || "Designated Departure Point" : booking.location}
            </p>
            <p className="text-neutral-500 text-[11px]">
              {isHi
                ? "कृपया प्रस्थान समय से 30 मिनट पहले वैध सरकारी फोटो पहचान पत्र के साथ उपस्थित हों।"
                : "Please report 30 minutes prior to scheduled departure with valid Govt Photo ID."}
            </p>
          </div>

          <div className="space-y-1">
            <p className="font-bold text-neutral-500 uppercase tracking-wider text-[10px]">
              {isTrip ? (isHi ? "लीड ट्रिप कैप्टन व आयोजक" : "Lead Trip Captain & Planner") : (isHi ? "नियुक्त ट्रैवल क्रिएटर" : "Assigned Travel Creator")}
            </p>
            <p className="font-bold text-neutral-900 text-sm">
              {isTrip ? booking.trip?.planner?.name || "Travago Verified Organizer" : booking.creator?.displayName || "Verified Creator"}
            </p>
            <p className="text-neutral-500 text-[11px] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{isHi ? `सहायता: ${settings.supportPhone}` : `Helpline: ${settings.supportPhone}`}</span>
              <span>&bull;</span>
              <span>{settings.supportEmail}</span>
            </p>
          </div>
        </div>

        {/* Itemized GST Tax Invoice Breakdown */}
        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
            <h3 className="font-extrabold text-sm text-neutral-900 flex items-center gap-1.5 uppercase tracking-wider">
              <FileText className="w-4 h-4 text-[#00AA6C]" />
              {t("invoice.taxBreakdown", "Tax Invoice & Payment Breakdown")}
            </h3>
            <span className="text-[11px] font-mono text-neutral-500">
              {isHi ? "रसीद संख्या:" : "Receipt No:"} RCPT-{booking.id.slice(-6).toUpperCase()}
            </span>
          </div>

          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-neutral-200 text-neutral-500 text-left">
                <th className="py-2 font-bold">{isHi ? "विवरण" : "Item Description"}</th>
                <th className="py-2 font-bold text-center">HSN/SAC</th>
                <th className="py-2 font-bold text-right">{isHi ? "राशि (INR)" : "Amount (INR)"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              <tr>
                <td className="py-2.5 font-semibold text-neutral-900">
                  {isTrip
                    ? `${booking.trip?.title} (${booking.guests} ${isHi ? "यात्री" : `Guest${booking.guests > 1 ? "s" : ""}`})`
                    : `${booking.title} - Creator Hire`}
                </td>
                <td className="py-2.5 text-center font-mono text-neutral-600">
                  {isTrip ? "998553" : "998311"}
                </td>
                <td className="py-2.5 text-right font-bold text-neutral-900">
                  {formatCurrency(baseFare)}
                </td>
              </tr>

              {discountAmount > 0 && (
                <tr className="text-emerald-700 bg-emerald-50/50">
                  <td className="py-2 font-bold">
                    {t("checkout.discount", "Promo Discount")} ({booking.couponCode || "SPECIAL OFFER"})
                  </td>
                  <td className="py-2 text-center font-mono">-</td>
                  <td className="py-2 text-right font-extrabold">
                    -{formatCurrency(discountAmount)}
                  </td>
                </tr>
              )}

              <tr>
                <td className="py-2 text-neutral-600">
                  {isHi ? "कर योग्य शुद्ध मूल्य (Net Taxable Value)" : "Net Taxable Value"}
                </td>
                <td className="py-2 text-center font-mono">-</td>
                <td className="py-2 text-right font-semibold text-neutral-800">
                  {formatCurrency(netAmount)}
                </td>
              </tr>

              <tr>
                <td className="py-2 text-neutral-600">
                  {isHi ? `जीएसटी शामिल (${gstRate}%)` : `GST Included (${gstRate}%)`}
                </td>
                <td className="py-2 text-center font-mono">-</td>
                <td className="py-2 text-right font-semibold text-neutral-800">
                  {formatCurrency(gstAmount)}
                </td>
              </tr>

              <tr className="border-t-2 border-neutral-900 text-sm">
                <td className="py-3 font-extrabold text-neutral-900">
                  {isHi ? "Razorpay द्वारा कुल भुगतान" : "Total Paid via Razorpay"}
                </td>
                <td className="py-3 text-center font-mono">-</td>
                <td className="py-3 text-right font-black text-neutral-900 text-base">
                  {formatCurrency(totalAmount)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer Notes & Legal */}
        <div className="p-6 sm:p-8 bg-neutral-50 text-[11px] text-neutral-500 border-t border-neutral-200 space-y-2">
          <p className="font-bold text-neutral-700 uppercase tracking-wider text-[10px]">
            {isHi ? "यात्री नियम एवं सलाह:" : "Passenger Terms & Advisory:"}
          </p>
          <ul className="list-disc pl-4 space-y-1">
            <li>
              {isHi
                ? "पूरी यात्रा के दौरान वैध सरकारी फोटो पहचान पत्र (आधार / वोटर आईडी / पासपोर्ट) साथ रखना अनिवार्य है।"
                : "Carrying valid government photo identification (Aadhaar / Voter ID / Passport) is mandatory during the entire tour."}
            </li>
            <li>
              {isHi
                ? "केदारनाथ, स्पीति, लद्दाख जैसे ऊंचाई वाले क्षेत्रों में मौसम और स्वास्थ्य अनुकूलन निर्देशों का पालन अनिवार्य है।"
                : "In high-altitude Himalayan sectors (Kedarnath, Spiti, Ladakh), strict acclimatization guidelines must be adhered to."}
            </li>
            <li>
              {isHi
                ? "अचानक मौसम खराब होने या भूस्खलन की स्थिति में यात्रियों की सुरक्षा हेतु प्रमाणित टूर कैप्टन द्वारा वैकल्पिक मार्ग की व्यवस्था की जाएगी।"
                : "In case of sudden weather disruptions or landslides, alternate routes will be arranged by the certified Trip Captain in the interest of safety."}
            </li>
            <li>
              {isHi
                ? "यह कंप्यूटर-जनित टैक्स चालान और बोर्डिंग पास है, इस पर भौतिक हस्ताक्षर की आवश्यकता नहीं है।"
                : "This is a computer-generated tax invoice and boarding pass and does not require a physical signature."}
            </li>
          </ul>
          <p className="pt-2 text-center text-neutral-400">
            {isHi ? "Travago चुनने के लिए धन्यवाद • असली भारत की खोज करें" : "Thank you for choosing Travago • Discover the Real India"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BookingTicketPage({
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
      <TicketContent bookingId={bookingId} />
    </Suspense>
  );
}
