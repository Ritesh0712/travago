"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Star,
  Upload,
  User,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { trCategory, trStatus } from "@/lib/translations";

export default function MarketplaceBookingsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("All");
  const [reviewBookingId, setReviewBookingId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login?redirect=/marketplace/bookings");
      return;
    }

    if (user) {
      fetchBookings();
    }
  }, [user, authLoading]);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/marketplace/bookings");
      const data = await res.json();
      if (data.bookings) {
        setBookings(data.bookings);
      }
    } catch (err) {
      console.error("Failed to fetch marketplace bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveWork = async (bookingId: string) => {
    try {
      const res = await fetch(`/api/marketplace/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Completed" }),
      });
      if (res.ok) {
        await fetchBookings();
      }
    } catch (err) {
      console.error("Failed to approve work:", err);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewBookingId) return;

    setSubmittingReview(true);
    try {
      const booking = bookings.find((b) => b.id === reviewBookingId);
      if (!booking) return;

      const res = await fetch("/api/marketplace/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: reviewBookingId,
          creatorId: booking.creatorId,
          rating,
          comment: reviewComment,
        }),
      });

      if (res.ok) {
        setReviewBookingId(null);
        setReviewComment("");
        await fetchBookings();
      } else {
        const d = await res.json();
        alert(d.error || "Failed to submit review.");
      }
    } catch (err) {
      console.error("Review submission error:", err);
    } finally {
      setSubmittingReview(false);
    }
  };

  const filtered = bookings.filter((b) => {
    if (filterStatus === "All") return true;
    return b.status === filterStatus;
  });

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center p-8">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-neutral-600">Loading Bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-black py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-extrabold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
              {t("checkout.secureEscrow", "Travago Pay Escrow Protection")}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {isHi ? "मेरी क्रिएटर बुकिंग व प्रोजेक्ट्स" : "My Creator Bookings & Projects"}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              {isHi
                ? "क्रिएटर के डिलिवरेबल्स ट्रैक करें, कार्य स्वीकृत करें, चैट करें और समीक्षा दें।"
                : "Track creator deliverables, approve submitted work, chat, and submit ratings."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/creators"
              className="px-5 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap"
            >
              {isHi ? "और क्रिएटर्स हायर करें" : "Hire More Creators"}
            </Link>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {["All", "Pending", "Confirmed", "DeliverablesSubmitted", "Completed"].map(
            (st) => (
              <button
                key={st}
                type="button"
                onClick={() => setFilterStatus(st)}
                className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  filterStatus === st
                    ? "bg-black text-white shadow-xs"
                    : "bg-white text-neutral-600 hover:text-black border border-neutral-200"
                }`}
              >
                {st === "DeliverablesSubmitted"
                  ? (isHi ? "डिलिवरेबल्स तैयार" : "Deliverables Ready")
                  : st === "All"
                  ? `${isHi ? "सभी बुकिंग" : "All Bookings"} (${bookings.length})`
                  : trStatus(st, language)}
              </button>
            )
          )}
        </div>

        {/* Bookings List */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl border border-neutral-200 p-12 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-neutral-100 text-neutral-400 flex items-center justify-center mx-auto text-xl">
              📂
            </div>
            <h3 className="text-base font-extrabold text-black">No bookings found</h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto">
              You haven&apos;t commissioned any creators under this filter yet. Explore creators to get started!
            </p>
            <Link
              href="/creators"
              className="inline-block px-5 py-2 rounded-full bg-black text-white text-xs font-bold"
            >
              Discover Creators →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((b) => (
              <div
                key={b.id}
                className="bg-white rounded-2xl sm:rounded-3xl border border-neutral-200 p-5 sm:p-6 hover:shadow-xs transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={b.creator?.profileImage || "/images/avatar-default.svg"}
                      alt={b.creator?.displayName}
                      className="w-14 h-14 rounded-2xl object-cover border border-neutral-200"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/creators/${b.creator?.slug}`}
                          className="font-extrabold text-base text-black hover:underline"
                        >
                          {b.creator?.displayName}
                        </Link>
                        {b.creator?.isVerified && (
                          <span className="text-[10px] font-bold text-[#00AA6C] flex items-center gap-0.5">
                            <CheckCircle2 className="w-3 h-3 text-[#00AA6C]" /> Verified
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-500">
                        {trCategory(b.creator?.primaryCategory || "", language)} • {b.location}
                      </p>
                      <p className="text-xs font-semibold text-neutral-700 mt-1">
                        {isHi ? "शीर्षक:" : "Title:"} <strong className="text-black">{b.title}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-neutral-100">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                        b.status === "Completed"
                          ? "bg-emerald-100 text-emerald-800"
                          : b.status === "Confirmed"
                          ? "bg-blue-100 text-blue-800"
                          : b.status === "DeliverablesSubmitted"
                          ? "bg-purple-100 text-purple-800"
                          : b.status === "Pending"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-neutral-100 text-neutral-700"
                      }`}
                    >
                      {trStatus(b.status, language)}
                    </span>
                    <p className="text-lg font-black text-black mt-1">
                      ₹{b.totalAmount?.toLocaleString("en-IN")}
                    </p>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase">
                      {isHi ? "भुगतान:" : "Payment:"} {trStatus(b.paymentStatus, language)}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#F2F1EC] text-xs space-y-1">
                  <p className="font-bold text-neutral-700">{isHi ? "कार्य का विवरण:" : "Scope of Work:"}</p>
                  <p className="text-neutral-600">{b.requirements}</p>
                </div>

                {/* Deliverables Notice if ready */}
                {b.deliverablesUrl && (
                  <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <p className="font-extrabold text-purple-900 flex items-center gap-1.5">
                        <Upload className="w-4 h-4 text-purple-600" />
                        Creator Has Submitted Deliverables:
                      </p>
                      <a
                        href={b.deliverablesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-700 underline font-semibold mt-0.5 inline-block"
                      >
                        {b.deliverablesUrl} →
                      </a>
                    </div>
                    {b.status === "DeliverablesSubmitted" && (
                      <button
                        type="button"
                        onClick={() => handleApproveWork(b.id)}
                        className="px-4 py-2 rounded-full bg-purple-700 hover:bg-purple-800 text-white font-extrabold transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
                      >
                        Approve &amp; Release Payment →
                      </button>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-100">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/marketplace/messages?with=${b.creator?.userId || b.clientUserId}`}
                      className="px-3.5 py-1.5 rounded-full border border-neutral-300 hover:border-black text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#00AA6C]" />
                      {isHi ? "सीधी चैट" : "Direct Chat"}
                    </Link>

                    {b.paymentStatus === "Unpaid" && (
                      <Link
                        href={`/marketplace/checkout/${b.id}`}
                        className="px-4 py-1.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-extrabold transition-colors inline-flex items-center gap-1.5"
                      >
                        <CreditCard className="w-3.5 h-3.5 text-[#34E0A1]" />
                        {isHi ? "Travago Pay से भुगतान करें →" : "Pay via Travago Pay →"}
                      </Link>
                    )}

                    {b.paymentStatus === "Paid" && (
                      <Link
                        href={`/bookings/ticket/${b.id}?type=marketplace`}
                        target="_blank"
                        className="px-4 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-[#006B43] text-xs font-extrabold transition-colors inline-flex items-center gap-1.5"
                      >
                        <CreditCard className="w-3.5 h-3.5 text-[#00AA6C]" />
                        {isHi ? "टैक्स चालान व पास →" : "Tax Invoice & Pass →"}
                      </Link>
                    )}
                  </div>

                  <div>
                    {b.status === "Completed" && !b.review && (
                      <button
                        type="button"
                        onClick={() => setReviewBookingId(b.id)}
                        className="px-4 py-1.5 rounded-full bg-[#00AA6C] text-white text-xs font-extrabold hover:bg-[#008f5a] transition-colors cursor-pointer inline-flex items-center gap-1"
                      >
                        <Star className="w-3.5 h-3.5 fill-white" />
                        {isHi ? "समीक्षा लिखें" : "Write Review"}
                      </button>
                    )}

                    {b.review && (
                      <span className="text-xs font-bold text-neutral-500 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" /> Reviewed (★ {b.review.rating})
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Modal */}
      {reviewBookingId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-4 shadow-xl">
            <h3 className="text-lg font-extrabold text-black">Review Creator Experience</h3>
            <p className="text-xs text-neutral-600">
              Share your honest feedback to help future travellers and businesses hire top travel creators.
            </p>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-neutral-700 mb-1">Star Rating</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`text-2xl cursor-pointer ${
                        star <= rating ? "text-amber-400" : "text-neutral-300"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                  <span className="font-extrabold text-black ml-2">{rating} / 5</span>
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">
                  Your Review / Testimonial *
                </label>
                <textarea
                  required
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="The creator was punctual, delivered stunning 4K drone footage, and captured magical sunset shots..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 outline-none focus:border-black font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewBookingId(null)}
                  className="px-4 py-2 rounded-full border border-neutral-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="px-5 py-2 rounded-full bg-black hover:bg-neutral-800 text-white font-extrabold transition-colors disabled:opacity-50"
                >
                  {submittingReview ? "Submitting..." : "Submit Review →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
