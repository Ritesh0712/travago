"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Briefcase,
  Camera,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  Eye,
  FileCheck,
  Instagram,
  Layers,
  MessageSquare,
  Sparkles,
  Star,
  Upload,
  User,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { ProfileEditor } from "@/components/ProfileEditor";

export default function CreatorDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  const [creatorProfile, setCreatorProfile] = useState<any>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deliverableInput, setDeliverableInput] = useState<{ [id: string]: string }>({});
  const [dashTab, setDashTab] = useState<"workspace" | "profile">("workspace");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login?redirect=/creator/dashboard");
      return;
    }

    if (user) {
      fetchDashboardData();
    }
  }, [user, authLoading]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch current creator profile
      const meRes = await fetch("/api/auth/me");
      const meData = await meRes.json();
      const profile = meData.creatorProfile || meData.user?.creatorProfile;
      if (profile) {
        setCreatorProfile(profile);
      }

      // 2. Fetch bookings for this creator
      const bookingsRes = await fetch("/api/marketplace/bookings?role=creator");
      const bookingsData = await bookingsRes.json();
      if (bookingsData.bookings) {
        setBookings(bookingsData.bookings);
      }
    } catch (err) {
      console.error("Failed to load creator dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBookingStatus = async (
    bookingId: string,
    newStatus: string,
    deliverablesUrl?: string
  ) => {
    setUpdatingId(bookingId);
    try {
      const res = await fetch(`/api/marketplace/bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: newStatus,
          deliverablesUrl: deliverablesUrl || undefined,
        }),
      });

      if (res.ok) {
        await fetchDashboardData();
      }
    } catch (err) {
      console.error("Failed to update booking:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center p-8">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-neutral-600">Loading Creator Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!creatorProfile) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-neutral-200 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#006B43] flex items-center justify-center mx-auto text-2xl">
            📸
          </div>
          <h2 className="text-xl font-extrabold text-black">Creator Profile Not Found</h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            You haven&apos;t set up a creator profile yet. Complete onboarding to showcase your portfolio, packages &amp; receive brand sponsorships.
          </p>
          <Link
            href="/creator/register"
            className="inline-block w-full py-3 rounded-full bg-black text-white text-xs font-extrabold hover:bg-neutral-800 transition-colors"
          >
            Create Creator Profile →
          </Link>
        </div>
      </div>
    );
  }

  // Calculate earnings
  const completedBookings = bookings.filter((b) => b.status === "Completed");
  const totalEarnings = completedBookings.reduce((sum, b) => sum + (b.creatorEarnings || 0), 0);
  const pendingEscrow = bookings
    .filter((b) => b.status === "Confirmed" || b.status === "DeliverablesSubmitted")
    .reduce((sum, b) => sum + (b.creatorEarnings || 0), 0);

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-black py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header Profile Banner */}
        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <img
              src={creatorProfile.profileImage || "/images/avatar-default.svg"}
              alt={creatorProfile.displayName}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#00AA6C]"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-black">
                  {creatorProfile.displayName}
                </h1>
                {creatorProfile.isVerified && (
                  <span className="px-2 py-0.5 rounded-full bg-[#EAFBF4] text-[#004F32] text-[10px] font-black border border-[#00AA6C]/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#00AA6C]" /> Verified Creator
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-neutral-600">
                {creatorProfile.primaryCategory} • {creatorProfile.city}, {creatorProfile.state}
              </p>
              <div className="flex items-center gap-3 text-xs font-bold pt-0.5">
                <span className="flex items-center gap-1 text-black">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {(creatorProfile.ratings ?? creatorProfile.rating ?? 5.0).toFixed(1)} ({creatorProfile.reviewCount ?? 0} reviews)
                </span>
                {creatorProfile.instagramHandle && (
                  <span className="text-neutral-500 flex items-center gap-1">
                    <Instagram className="w-3.5 h-3.5 text-pink-600" />
                    @{creatorProfile.instagramHandle}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/verify"
              className="px-4 py-2 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/30 hover:bg-[#d8f7eb] text-[#004F32] text-xs font-extrabold transition-colors inline-flex items-center gap-1.5"
            >
              <FileCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
              {user?.isVerified
                ? isHi ? "KYC सत्यापित ✓" : "KYC Verified ✓"
                : isHi ? "ID सत्यापन करें" : "Submit KYC / Verify"}
            </Link>
            <Link
              href={`/creators/${creatorProfile.slug}`}
              className="px-4 py-2 rounded-full border border-neutral-300 hover:border-black text-xs font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              {isHi ? "पब्लिक प्रोफ़ाइल देखें" : "View Public Profile"}
            </Link>
            <Link
              href="/campaigns"
              className="px-4 py-2 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <Briefcase className="w-3.5 h-3.5" />
              {isHi ? "ब्रांड अभियान देखें" : "Browse Brand Campaigns"}
            </Link>
          </div>
        </div>

        {/* Workspace / Profile Switcher */}
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-3">
          <button
            type="button"
            onClick={() => setDashTab("workspace")}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              dashTab === "workspace"
                ? "bg-[#002B11] text-[#34E0A1]"
                : "bg-white text-neutral-700 border border-neutral-300 hover:border-black"
            }`}
          >
            {isHi ? "असाइनमेंट व कमाई" : "Assignments & Earnings"}
          </button>
          <button
            type="button"
            onClick={() => setDashTab("profile")}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              dashTab === "profile"
                ? "bg-[#002B11] text-[#34E0A1]"
                : "bg-white text-neutral-700 border border-neutral-300 hover:border-black"
            }`}
          >
            <User className="w-4 h-4" />
            {isHi ? "प्रोफ़ाइल (सभी विवरण)" : "Profile (All Details)"}
          </button>
        </div>

        {dashTab === "profile" ? (
          <ProfileEditor />
        ) : (
        <>
        {/* 4 Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-1 shadow-xs">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
              {isHi ? "कुल कमाई (Net)" : "Total Earnings (Net)"}
            </span>
            <p className="text-2xl font-black text-[#006B43]">
              ₹{totalEarnings.toLocaleString("en-IN")}
            </p>
            <p className="text-[10px] text-neutral-500">{isHi ? "90% क्रिएटर पेआउट जारी" : "90% net creator payout released"}</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-1 shadow-xs">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
              {isHi ? "एस्क्रो में / लंबित" : "In Escrow / Pending"}
            </span>
            <p className="text-2xl font-black text-amber-600">
              ₹{pendingEscrow.toLocaleString("en-IN")}
            </p>
            <p className="text-[10px] text-neutral-500">{isHi ? "Travago Pay द्वारा सुरक्षित" : "Secured via Travago Pay"}</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-1 shadow-xs">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
              {isHi ? "कुल बुकिंग" : "Total Bookings"}
            </span>
            <p className="text-2xl font-black text-black">{bookings.length}</p>
            <p className="text-[10px] text-neutral-500">{isHi ? "सीधे क्लाइंट व ब्रांड ऑर्डर" : "Direct client & brand orders"}</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-1 shadow-xs">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
              {isHi ? "प्लेटफॉर्म शुल्क दर" : "Platform Fee Rate"}
            </span>
            <p className="text-2xl font-black text-[#00AA6C]">10%</p>
            <p className="text-[10px] text-neutral-500">{isHi ? "निश्चित पारदर्शी शुल्क" : "Fixed fair marketplace fee"}</p>
          </div>
        </div>

        {/* Bookings & Assignments Section */}
        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-black">
                {isHi ? `क्लाइंट व ब्रांड असाइनमेंट (${bookings.length})` : `Client & Brand Assignments (${bookings.length})`}
              </h2>
              <p className="text-xs text-neutral-500">
                {isHi
                  ? "आने वाले शूट्स प्रबंधित करें, असाइनमेंट स्वीकार करें और डिलिवरेबल्स अपलोड करें।"
                  : "Manage incoming shoots, accept assignments, and upload completed deliverables."}
              </p>
            </div>
            <Link
              href="/marketplace/messages"
              className="text-xs font-bold text-[#006B43] hover:underline flex items-center gap-1"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              {isHi ? "क्लाइंट्स के साथ चैट करें →" : "Chat with Clients →"}
            </Link>
          </div>

          {bookings.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Camera className="w-10 h-10 text-neutral-300 mx-auto" />
              <p className="text-sm font-bold text-neutral-600">No booking requests yet.</p>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                Keep your portfolio updated or apply for brand campaigns on the campaigns portal!
              </p>
              <Link
                href="/campaigns"
                className="inline-block px-5 py-2 rounded-full bg-black text-white text-xs font-bold"
              >
                Apply for Campaigns
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-neutral-100">
              {bookings.map((b) => {
                const isUpdating = updatingId === b.id;
                return (
                  <div key={b.id} className="py-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-extrabold text-sm sm:text-base text-black">
                            {b.title}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                              b.status === "Completed"
                                ? "bg-emerald-100 text-emerald-800"
                                : b.status === "Confirmed"
                                ? "bg-blue-100 text-blue-800"
                                : b.status === "DeliverablesSubmitted"
                                ? "bg-purple-100 text-purple-800"
                                : b.status === "Pending"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-neutral-100 text-neutral-800"
                            }`}
                          >
                            {b.status}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                            {b.paymentStatus}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-600 mt-1">
                          Client: <strong>{b.client?.name}</strong> • Location: <strong>{b.location}</strong> • Date: <strong>{b.startDate}</strong>
                        </p>
                      </div>

                      <div className="text-right sm:shrink-0">
                        <p className="text-xs text-neutral-500">Your Earnings (Net 90%)</p>
                        <p className="text-lg font-black text-[#006B43]">
                          ₹{(b.creatorEarnings || 0).toLocaleString("en-IN")}
                        </p>
                        <p className="text-[10px] text-neutral-400">Total: ₹{b.totalAmount.toLocaleString("en-IN")}</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#F2F1EC] text-xs space-y-1">
                      <p className="font-bold text-neutral-700">Project Requirements &amp; Scope:</p>
                      <p className="text-neutral-600 leading-relaxed">{b.requirements}</p>
                    </div>

                    {/* Action Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/marketplace/messages?with=${b.clientUserId}`}
                          className="px-3.5 py-1.5 rounded-full border border-neutral-300 hover:border-black text-xs font-bold transition-colors inline-flex items-center gap-1"
                        >
                          <MessageSquare className="w-3 h-3 text-[#00AA6C]" />
                          Chat with Client
                        </Link>

                        {b.deliverablesUrl && (
                          <a
                            href={b.deliverablesUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-1.5 rounded-full bg-purple-50 text-purple-800 border border-purple-200 text-xs font-bold hover:bg-purple-100 transition-colors inline-flex items-center gap-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Submitted Deliverables
                          </a>
                        )}
                      </div>

                      {/* Status specific actions */}
                      <div className="flex items-center gap-2">
                        {b.status === "Pending" && (
                          <>
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => handleUpdateBookingStatus(b.id, "Accepted")}
                              className="px-4 py-1.5 rounded-full bg-[#006B43] hover:bg-[#004F32] text-white text-xs font-extrabold transition-colors disabled:opacity-50"
                            >
                              Accept Assignment
                            </button>
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() => handleUpdateBookingStatus(b.id, "Cancelled")}
                              className="px-3.5 py-1.5 rounded-full border border-neutral-300 hover:bg-neutral-100 text-neutral-700 text-xs font-bold transition-colors disabled:opacity-50"
                            >
                              Decline
                            </button>
                          </>
                        )}

                        {(b.status === "Confirmed" || b.status === "Accepted") && (
                          <div className="flex items-center gap-2">
                            <input
                              type="url"
                              placeholder="Drive/Dropbox folder link..."
                              value={deliverableInput[b.id] || ""}
                              onChange={(e) =>
                                setDeliverableInput({
                                  ...deliverableInput,
                                  [b.id]: e.target.value,
                                })
                              }
                              className="px-3 py-1.5 rounded-xl border border-neutral-300 bg-white text-xs outline-none focus:border-black w-48 sm:w-60"
                            />
                            <button
                              type="button"
                              disabled={isUpdating || !deliverableInput[b.id]}
                              onClick={() =>
                                handleUpdateBookingStatus(
                                  b.id,
                                  "DeliverablesSubmitted",
                                  deliverableInput[b.id]
                                )
                              }
                              className="px-4 py-1.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-colors disabled:opacity-50 whitespace-nowrap inline-flex items-center gap-1"
                            >
                              <Upload className="w-3 h-3" />
                              Submit Work
                            </button>
                          </div>
                        )}

                        {b.status === "DeliverablesSubmitted" && (
                          <span className="text-xs font-bold text-purple-700 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> Awaiting Client Approval
                          </span>
                        )}

                        {b.status === "Completed" && (
                          <span className="text-xs font-extrabold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" /> Completed &amp; Paid
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        </>
        )}
      </div>
    </div>
  );
}
