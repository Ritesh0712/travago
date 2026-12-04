"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  Eye,
  Filter,
  Layers,
  MapPin,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { ALL_INDIAN_STATES_AND_UTS } from "@/lib/india-data";
import { ProfileEditor } from "@/components/ProfileEditor";

export default function BusinessDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const [businessProfile, setBusinessProfile] = useState<any>(null);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [dashTab, setDashTab] = useState<"workspace" | "profile">("workspace");

  // New Campaign Form Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDestination, setNewDestination] = useState("");
  const [newState, setNewState] = useState("Rajasthan");
  const [newDescription, setNewDescription] = useState("");
  const [newCategory, setNewCategory] = useState("Instagram Reel Creator");
  const [newBudget, setNewBudget] = useState("25000");
  const [newTravelDates, setNewTravelDates] = useState("15 Dec - 18 Dec 2026");
  const [newDeliverables, setNewDeliverables] = useState(
    "3 High-Production Reels + 15 High-Res Photos + Story Coverage"
  );
  const [newCreatorsNeeded, setNewCreatorsNeeded] = useState("2");
  const [newDeadline, setNewDeadline] = useState("30 Nov 2026");
  const [isSponsoredTrip, setIsSponsoredTrip] = useState(false);
  const [tripNights, setTripNights] = useState("3");
  const [accommodationDetails, setAccommodationDetails] = useState(
    "Luxury Pool Villa stay included"
  );
  const [mealsIncluded, setMealsIncluded] = useState("All Meals (Breakfast, Lunch, Dinner)");
  const [travelCovered, setTravelCovered] = useState("Flight / Train reimbursement provided");
  const [creatingCampaign, setCreatingCampaign] = useState(false);

  // Expand campaign applicants
  const [expandedCampaignId, setExpandedCampaignId] = useState<string | null>(null);
  const [campaignDetails, setCampaignDetails] = useState<{ [id: string]: any }>({});
  const [updatingAppId, setUpdatingAppId] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login?redirect=/business/dashboard");
      return;
    }

    if (user) {
      fetchDashboardData();
    }
  }, [user, authLoading]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch current business profile
      const meRes = await fetch("/api/auth/me");
      const meData = await meRes.json();
      const profile = meData.businessProfile || meData.user?.businessProfile;
      if (profile) {
        setBusinessProfile(profile);
      }

      // 2. Fetch all campaigns
      const campRes = await fetch("/api/campaigns?status=All");
      const campData = await campRes.json();
      if (campData.campaigns && profile) {
        // Filter campaigns owned by this business
        const myCampaigns = campData.campaigns.filter(
          (c: any) => c.businessId === profile.id
        );
        setCampaigns(myCampaigns);
      }

      // 3. Fetch client bookings
      const bookRes = await fetch("/api/marketplace/bookings?role=client");
      const bookData = await bookRes.json();
      if (bookData.bookings) {
        setBookings(bookData.bookings);
      }
    } catch (err) {
      console.error("Failed to load business dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadCampaignApplications = async (campaignId: string) => {
    if (expandedCampaignId === campaignId) {
      setExpandedCampaignId(null);
      return;
    }

    setExpandedCampaignId(campaignId);
    if (!campaignDetails[campaignId]) {
      try {
        const res = await fetch(`/api/campaigns/${campaignId}`);
        const data = await res.json();
        if (data.campaign) {
          setCampaignDetails((prev) => ({
            ...prev,
            [campaignId]: data.campaign,
          }));
        }
      } catch (err) {
        console.error("Failed to load applicants:", err);
      }
    }
  };

  const handleApplicationAction = async (
    campaignId: string,
    applicationId: string,
    action: "Shortlisted" | "Accepted" | "Rejected"
  ) => {
    setUpdatingAppId(applicationId);
    try {
      const res = await fetch(`/api/campaigns/${campaignId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId,
          status: action,
        }),
      });

      if (res.ok) {
        // Refresh details
        const refreshedRes = await fetch(`/api/campaigns/${campaignId}`);
        const refreshedData = await refreshedRes.json();
        if (refreshedData.campaign) {
          setCampaignDetails((prev) => ({
            ...prev,
            [campaignId]: refreshedData.campaign,
          }));
        }
        // Also refresh bookings
        const bookRes = await fetch("/api/marketplace/bookings?role=client");
        const bookData = await bookRes.json();
        if (bookData.bookings) setBookings(bookData.bookings);
      }
    } catch (err) {
      console.error("Failed to update application:", err);
    } finally {
      setUpdatingAppId(null);
    }
  };

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatingCampaign(true);
    try {
      const res = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          destination: newDestination,
          state: newState,
          description: newDescription,
          categoryRequired: newCategory,
          budget: parseFloat(newBudget) || 15000,
          travelStartDate: newTravelDates.split("-")[0]?.trim() || "Immediate",
          travelEndDate: newTravelDates.split("-")[1]?.trim() || "Flexible",
          deliverables: newDeliverables,
          creatorsRequired: parseInt(newCreatorsNeeded) || 1,
          deadline: newDeadline,
          isSponsoredTrip,
          tripNights: isSponsoredTrip ? parseInt(tripNights) || 3 : null,
          accommodationDetails: isSponsoredTrip ? accommodationDetails : null,
          mealsIncluded: isSponsoredTrip ? mealsIncluded : null,
          travelCovered: isSponsoredTrip ? travelCovered : null,
        }),
      });

      if (res.ok) {
        setShowCreateModal(false);
        // Reset form
        setNewTitle("");
        setNewDestination("");
        setNewDescription("");
        await fetchDashboardData();
      } else {
        const d = await res.json();
        alert(d.error || "Failed to publish campaign.");
      }
    } catch (err) {
      console.error("Error creating campaign:", err);
    } finally {
      setCreatingCampaign(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center p-8">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-neutral-600">Loading Brand Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!businessProfile) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-neutral-200 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto text-2xl">
            🏨
          </div>
          <h2 className="text-xl font-extrabold text-black">Brand Profile Not Registered</h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Register your hotel, resort, travel company, or tourism agency to publish creator campaigns and book top travel photographers.
          </p>
          <Link
            href="/business/register"
            className="inline-block w-full py-3 rounded-full bg-black text-white text-xs font-extrabold hover:bg-neutral-800 transition-colors"
          >
            Register Brand Account →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-black py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Brand Banner Header */}
        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <img
              src={businessProfile.logo || "/images/avatar-default.svg"}
              alt={businessProfile.companyName}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#00AA6C]"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-black">
                  {businessProfile.companyName}
                </h1>
                {businessProfile.isVerified && (
                  <span className="px-2 py-0.5 rounded-full bg-[#EAFBF4] text-[#004F32] text-[10px] font-black border border-[#00AA6C]/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#00AA6C]" /> Verified Brand
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-neutral-600">
                {businessProfile.brandType} • {businessProfile.city}, {businessProfile.state}
              </p>
              {businessProfile.website && (
                <a
                  href={businessProfile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#006B43] hover:underline flex items-center gap-1"
                >
                  <ExternalLink className="w-3 h-3" />
                  {businessProfile.website.replace(/^https?:\/\//, "")}
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/verify"
              className="px-4 py-2.5 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/30 hover:bg-[#d8f7eb] text-[#004F32] text-xs font-extrabold transition-colors inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
              {user?.isVerified
                ? isHi ? "KYC सत्यापित ✓" : "KYC Verified ✓"
                : isHi ? "ब्रांड KYC भेजें" : "Submit Brand KYC"}
            </Link>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="px-5 py-2.5 rounded-full bg-[#006B43] hover:bg-[#004F32] text-white text-xs sm:text-sm font-extrabold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Post New Campaign / Trip
            </button>
            <Link
              href="/creators"
              className="px-4 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-1.5"
            >
              <Users className="w-3.5 h-3.5" />
              Search Creators
            </Link>
          </div>
        </div>

        {/* Campaigns / Profile Switcher */}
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
            {isHi ? "अभियान व हायर" : "Campaigns & Creator Hires"}
          </button>
          <button
            type="button"
            onClick={() => setDashTab("profile")}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              dashTab === "profile"
                ? "bg-[#002B11] text-[#34E0A1]"
                : "bg-white text-neutral-700 border border-neutral-300 hover:border-black"
            }`}
          >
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
              {isHi ? "प्रकाशन अभियान" : "Published Campaigns"}
            </span>
            <p className="text-2xl font-black text-black">{campaigns.length}</p>
            <p className="text-[10px] text-neutral-500">{isHi ? "सक्रिय प्रमोशन प्रोजेक्ट्स" : "Active promoter briefs"}</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-1 shadow-xs">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
              {isHi ? "कुल आवेदन" : "Total Applications"}
            </span>
            <p className="text-2xl font-black text-[#006B43]">
              {campaigns.reduce((sum, c) => sum + (c._count?.applications || 0), 0)}
            </p>
            <p className="text-[10px] text-neutral-500">{isHi ? "प्राप्त क्रिएटर प्रस्ताव" : "Creator proposals received"}</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-1 shadow-xs">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
              {isHi ? "सक्रिय हायर व बुकिंग" : "Active Hires & Bookings"}
            </span>
            <p className="text-2xl font-black text-blue-700">{bookings.length}</p>
            <p className="text-[10px] text-neutral-500">{isHi ? "नियुक्त क्रिएटर्स" : "Creators currently commissioned"}</p>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-1 shadow-xs">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider">
              {isHi ? "भुगतान सुरक्षा" : "Payment Protection"}
            </span>
            <p className="text-2xl font-black text-[#00AA6C]">{isHi ? "Travago एस्क्रो" : "Travago Escrow"}</p>
            <p className="text-[10px] text-neutral-500">{isHi ? "कार्य स्वीकृति पर रिलीज़" : "Release on work approval"}</p>
          </div>
        </div>

        {/* Campaigns Management Section */}
        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-black">
                {isHi ? `आपके प्रकाशित अभियान व प्रस्ताव (${campaigns.length})` : `Your Published Campaigns & Proposals (${campaigns.length})`}
              </h2>
              <p className="text-xs text-neutral-500">
                {isHi
                  ? "क्रिएटर्स के पोर्टफोलियो, प्रस्ताव और कीमत देखने के लिए किसी भी अभियान पर क्लिक करें।"
                  : "Click on any campaign to review applicant creator portfolios, compare bids & accept proposals."}
              </p>
            </div>
            <Link
              href="/marketplace/messages"
              className="text-xs font-bold text-[#006B43] hover:underline flex items-center gap-1 self-start sm:self-auto"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              {isHi ? "संदेश इनबॉक्स खोलें →" : "Open Message Inbox →"}
            </Link>
          </div>

          {campaigns.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Briefcase className="w-10 h-10 text-neutral-300 mx-auto" />
              <p className="text-sm font-bold text-neutral-600">No campaigns published yet.</p>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                Launch a campaign to receive applications from verified photographers, videographers, and influencers.
              </p>
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="px-5 py-2 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800"
              >
                Post First Campaign
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {campaigns.map((camp) => {
                const isExpanded = expandedCampaignId === camp.id;
                const details = campaignDetails[camp.id];
                const applications = details?.applications || [];

                return (
                  <div
                    key={camp.id}
                    className="border border-neutral-200 rounded-2xl p-5 hover:border-neutral-300 transition-all space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-extrabold text-base text-black">
                            {camp.title}
                          </h3>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                              camp.status === "Open"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-neutral-100 text-neutral-700"
                            }`}
                          >
                            {camp.status}
                          </span>
                          {camp.isSponsoredTrip && (
                            <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-extrabold">
                              Sponsored Trip
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-neutral-600 mt-1">
                          Destination: <strong>{camp.destination}, {camp.state}</strong> • Category: <strong>{camp.categoryRequired}</strong> • Deadline: <strong>{camp.deadline}</strong>
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-[11px] text-neutral-500">Budget</p>
                          <p className="text-base font-black text-black">
                            ₹{camp.budget.toLocaleString("en-IN")}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => loadCampaignApplications(camp.id)}
                          className="px-4 py-2 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-extrabold transition-colors cursor-pointer"
                        >
                          {isExpanded
                            ? "Hide Applicants"
                            : `View Applicants (${camp._count?.applications || 0})`}
                        </button>
                      </div>
                    </div>

                    <div className="text-xs text-neutral-600 bg-[#F2F1EC] p-3 rounded-xl">
                      <strong>Deliverables:</strong> {camp.deliverables}
                    </div>

                    {/* Expanded Applicants Drawer */}
                    {isExpanded && (
                      <div className="pt-4 border-t border-neutral-200 space-y-4 animate-in fade-in duration-200">
                        <h4 className="text-xs font-black uppercase tracking-wider text-[#006B43]">
                          Applicant Proposals ({applications.length})
                        </h4>

                        {applications.length === 0 ? (
                          <p className="text-xs text-neutral-500 py-3 italic">
                            No creators have applied to this campaign yet. Check back soon!
                          </p>
                        ) : (
                          <div className="grid grid-cols-1 gap-3">
                            {applications.map((app: any) => {
                              const isAppUpdating = updatingAppId === app.id;
                              return (
                                <div
                                  key={app.id}
                                  className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50/70 space-y-3"
                                >
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <div className="flex items-center gap-3">
                                      <img
                                        src={app.creator?.profileImage || "/images/avatar-default.svg"}
                                        alt={app.creator?.displayName}
                                        className="w-10 h-10 rounded-xl object-cover"
                                      />
                                      <div>
                                        <div className="flex items-center gap-1.5">
                                          <p className="text-sm font-extrabold text-black">
                                            {app.creator?.displayName}
                                          </p>
                                          <span className="text-[10px] font-bold text-neutral-500">
                                            ({app.creator?.primaryCategory})
                                          </span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[11px] text-neutral-500">
                                          <span>★ {app.creator?.ratings || 5.0}</span>
                                          {app.creator?.instagramHandle && (
                                            <span>• @{app.creator?.instagramHandle}</span>
                                          )}
                                        </div>
                                      </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                      <div className="text-right">
                                        <span className="text-[10px] text-neutral-400">Bid Amount</span>
                                        <p className="text-sm font-black text-[#006B43]">
                                          ₹{app.proposedPrice?.toLocaleString("en-IN")}
                                        </p>
                                      </div>
                                      <span
                                        className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                          app.status === "Accepted"
                                            ? "bg-emerald-100 text-emerald-800"
                                            : app.status === "Shortlisted"
                                            ? "bg-blue-100 text-blue-800"
                                            : app.status === "Rejected"
                                            ? "bg-rose-100 text-rose-800"
                                            : "bg-amber-100 text-amber-800"
                                        }`}
                                      >
                                        {app.status}
                                      </span>
                                    </div>
                                  </div>

                                  <div className="p-3 rounded-xl bg-white text-xs text-neutral-700 space-y-1">
                                    <p className="font-bold text-black">Pitch Message:</p>
                                    <p className="italic">&ldquo;{app.pitchMessage}&rdquo;</p>
                                    {app.portfolioLinks && (
                                      <p className="pt-1 text-[11px]">
                                        <strong>Portfolio Link:</strong>{" "}
                                        <a
                                          href={app.portfolioLinks}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-blue-600 hover:underline"
                                        >
                                          {app.portfolioLinks}
                                        </a>
                                      </p>
                                    )}
                                  </div>

                                  <div className="flex items-center justify-between pt-1">
                                    <Link
                                      href={`/creators/${app.creator?.slug}`}
                                      target="_blank"
                                      className="text-xs font-bold text-neutral-700 hover:text-black flex items-center gap-1"
                                    >
                                      <Eye className="w-3.5 h-3.5" /> View Creator Profile
                                    </Link>

                                    <div className="flex items-center gap-2">
                                      {app.status !== "Accepted" && (
                                        <>
                                          <button
                                            type="button"
                                            disabled={isAppUpdating}
                                            onClick={() =>
                                              handleApplicationAction(
                                                camp.id,
                                                app.id,
                                                "Shortlisted"
                                              )
                                            }
                                            className="px-3 py-1 rounded-full border border-blue-300 text-blue-700 text-xs font-bold hover:bg-blue-50 transition-colors"
                                          >
                                            Shortlist
                                          </button>
                                          <button
                                            type="button"
                                            disabled={isAppUpdating}
                                            onClick={() =>
                                              handleApplicationAction(
                                                camp.id,
                                                app.id,
                                                "Accepted"
                                              )
                                            }
                                            className="px-3.5 py-1 rounded-full bg-[#006B43] text-white text-xs font-extrabold hover:bg-[#004F32] transition-colors"
                                          >
                                            Accept &amp; Hire
                                          </button>
                                          <button
                                            type="button"
                                            disabled={isAppUpdating}
                                            onClick={() =>
                                              handleApplicationAction(
                                                camp.id,
                                                app.id,
                                                "Rejected"
                                              )
                                            }
                                            className="px-2.5 py-1 rounded-full text-rose-600 text-xs font-bold hover:bg-rose-50 transition-colors"
                                          >
                                            Reject
                                          </button>
                                        </>
                                      )}

                                      {app.status === "Accepted" && (
                                        <span className="text-xs font-extrabold text-emerald-700 flex items-center gap-1">
                                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" /> Hired for Campaign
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
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        </>
        )}
      </div>

      {/* Post Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 my-8 shadow-2xl relative">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-5 right-5 p-1 rounded-full hover:bg-neutral-100 text-neutral-500"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-black uppercase text-[#006B43]">
                Creator Briefing
              </span>
              <h3 className="text-xl font-extrabold text-black">
                Post Campaign or Sponsored Trip
              </h3>
            </div>

            <form onSubmit={handleCreateCampaign} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-neutral-700 mb-1">
                  Campaign Title *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Winter Reel Creator Campaign - Taj Udaipur"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm font-semibold outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">
                    Destination City *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDestination}
                    onChange={(e) => setNewDestination(e.target.value)}
                    placeholder="e.g. Udaipur"
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 font-semibold outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">
                    State / UT *
                  </label>
                  <select
                    value={newState}
                    onChange={(e) => setNewState(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 font-semibold outline-none focus:border-black"
                  >
                    {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">
                    Required Creator Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 font-semibold outline-none focus:border-black"
                  >
                    <option value="Instagram Reel Creator">Instagram Reel Creator</option>
                    <option value="Travel Photographer">Travel Photographer</option>
                    <option value="Drone Videographer">Drone Videographer</option>
                    <option value="Travel Influencer">Travel Influencer</option>
                    <option value="UGC Creator">UGC Creator</option>
                    <option value="Travel Filmmaker">Travel Filmmaker</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-neutral-700 mb-1">
                    Budget (₹ INR) *
                  </label>
                  <input
                    type="number"
                    required
                    value={newBudget}
                    onChange={(e) => setNewBudget(e.target.value)}
                    placeholder="25000"
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 font-semibold outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">
                  Required Deliverables *
                </label>
                <input
                  type="text"
                  required
                  value={newDeliverables}
                  onChange={(e) => setNewDeliverables(e.target.value)}
                  placeholder="3 High quality reels + 15 edited photos + stories"
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 font-semibold outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-700 mb-1">
                  Campaign Description &amp; Creative Brief *
                </label>
                <textarea
                  required
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Describe the aesthetic, vibe, shoot locations on property, and expectations..."
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 font-semibold outline-none focus:border-black"
                />
              </div>

              {/* Sponsored Trip Checkbox */}
              <div className="p-3.5 rounded-2xl bg-purple-50 border border-purple-200 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer font-extrabold text-purple-900">
                  <input
                    type="checkbox"
                    checked={isSponsoredTrip}
                    onChange={(e) => setIsSponsoredTrip(e.target.checked)}
                    className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500"
                  />
                  <span>This includes a Complimentary Sponsored Stay / Resort Trip</span>
                </label>

                {isSponsoredTrip && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs">
                    <div>
                      <span className="font-bold text-neutral-700">Nights Included:</span>
                      <input
                        type="number"
                        value={tripNights}
                        onChange={(e) => setTripNights(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-neutral-300 bg-white"
                      />
                    </div>
                    <div>
                      <span className="font-bold text-neutral-700">Meals:</span>
                      <input
                        type="text"
                        value={mealsIncluded}
                        onChange={(e) => setMealsIncluded(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-neutral-300 bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-full border border-neutral-300 font-bold hover:bg-neutral-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingCampaign}
                  className="px-6 py-2 rounded-full bg-[#006B43] hover:bg-[#004F32] text-white font-extrabold transition-colors disabled:opacity-50"
                >
                  {creatingCampaign ? "Publishing..." : "Publish Campaign →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
