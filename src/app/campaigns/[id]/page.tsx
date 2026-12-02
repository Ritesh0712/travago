"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  Gift,
  Globe,
  MapPin,
  Megaphone,
  Sparkles,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { trCategory, trState, trStatus } from "@/lib/translations";

export default function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  const [campaign, setCampaign] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Proposal Form State
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [proposedPrice, setProposedPrice] = useState("");
  const [pitchMessage, setPitchMessage] = useState("");
  const [portfolioLinks, setPortfolioLinks] = useState("");
  const [submittingProposal, setSubmittingProposal] = useState(false);

  useEffect(() => {
    const fetchCampaign = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/campaigns/${id}`, { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.campaign) {
          setCampaign(data.campaign);
          setProposedPrice(data.campaign.budget.toString());
        }
      } catch (err) {
        console.error("Failed to load campaign:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaign();
  }, [id]);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push(`/login?redirect=/campaigns/${id}`);
      return;
    }

    if (user.role !== "creator") {
      alert("Please register as a Travel Creator to apply for campaigns.");
      router.push("/creator/register");
      return;
    }

    setSubmittingProposal(true);
    try {
      const res = await fetch(`/api/campaigns/${id}/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          proposedPrice: parseFloat(proposedPrice) || campaign.budget,
          pitchMessage,
          portfolioLinks,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Your proposal pitch has been submitted successfully to the brand!");
        setIsApplyOpen(false);
        setCampaign((prev: any) => ({ ...prev, hasApplied: true }));
      } else {
        alert(data.error || "Failed to submit proposal.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSubmittingProposal(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-black border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-[60vh] bg-white flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-2xl font-extrabold text-black">Campaign Not Found</h2>
        <Link
          href="/campaigns"
          className="px-6 py-2.5 rounded-full bg-black text-white text-xs font-bold"
        >
          &larr; Back to Campaigns
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="bg-[#002B11] text-white py-12 sm:py-14 border-b border-emerald-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
          <Link
            href="/campaigns"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors mb-2"
          >
            ← {t("camp.back", "Back to Campaigns")}
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#34E0A1] text-black text-xs font-extrabold">
              {trCategory(campaign.categoryRequired, language)}
            </span>
            {campaign.isSponsoredTrip && (
              <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
                {isHi ? "स्पॉन्सर्ड यात्रा" : "Sponsored Travel"}
              </span>
            )}
            <span className="text-white/80 text-xs flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#34E0A1]" />
              {campaign.destination}, {trState(campaign.state, language)}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {campaign.title}
          </h1>

          <div className="flex items-center gap-3 pt-1">
            <img
              src={campaign.business.logo || "/images/avatar-default.svg"}
              alt={campaign.business.companyName}
              className="w-8 h-8 rounded-full object-cover border border-white/20 bg-white"
            />
            <span className="font-bold text-sm text-white">
              {campaign.business.companyName}
            </span>
            <span className="text-xs text-white/60">
              ({campaign.business.brandType})
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column (Brief, Deliverables, Accommodation) */}
        <div className="md:col-span-8 space-y-8">
          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-black">{t("camp.brief", "Campaign Brief")}</h2>
            <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-line">
              {campaign.description}
            </p>
          </section>

          <section className="space-y-3 p-5 rounded-2xl bg-[#FAFAF8] border border-neutral-200">
            <h3 className="text-base font-extrabold text-black flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#00AA6C]" />
              {t("camp.deliverables", "Required Deliverables")}
            </h3>
            <p className="text-sm font-semibold text-neutral-800">
              {campaign.deliverables}
            </p>
          </section>

          {/* Sponsored Trip Specifics */}
          {campaign.isSponsoredTrip && (
            <section className="space-y-3 p-5 rounded-2xl bg-[#EAFBF4] border border-emerald-200">
              <h3 className="text-base font-extrabold text-[#004F32] flex items-center gap-2">
                <Gift className="w-4 h-4 text-[#00AA6C]" />
                {isHi ? "स्पॉन्सर्ड यात्रा सुविधाएं व आतिथ्य" : "Sponsored Travel Coverage & Hospitality"}
              </h3>
              <p className="text-sm text-[#004F32] font-medium">
                {campaign.accommodationDetails || (isHi ? "मुफ्त डीलक्स रिसॉर्ट स्टे" : "Complimentary deluxe resort stay")}
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-bold text-[#004F32] pt-1">
                {campaign.mealsIncluded && <span>✔ {isHi ? "सभी भोजन शामिल" : "All Meals Included"}</span>}
                {campaign.travelCovered && <span>✔ {isHi ? "फ्लाइट / यात्रा खर्च शामिल" : "Flight / Transfers Covered"}</span>}
              </div>
            </section>
          )}

          {/* Timeline and Dates */}
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-black flex items-center gap-2">
              <Calendar className="w-4 h-4 text-neutral-500" />
              {t("camp.schedule", "Campaign Schedule")}
            </h2>
            <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl border border-neutral-200">
                <span className="text-neutral-500 font-medium block">
                  {isHi ? "शूट तिथियां:" : "Shoot Dates:"}
                </span>
                <span className="font-bold text-black">
                  {campaign.travelStartDate || (isHi ? "लचीली तिथियां" : "Flexible")} → {campaign.travelEndDate || (isHi ? "जारी" : "Ongoing")}
                </span>
              </div>
              <div className="p-4 rounded-xl border border-neutral-200">
                <span className="text-neutral-500 font-medium block">
                  {isHi ? "आवेदन अंतिम तिथि:" : "Application Deadline:"}
                </span>
                <span className="font-bold text-rose-600">
                  {new Date(campaign.deadline).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (Budget & Proposal CTA) */}
        <div className="md:col-span-4 space-y-5">
          <div className="p-6 rounded-3xl bg-[#FAFAF8] border border-neutral-200 space-y-4 shadow-xs sticky top-24">
            <div>
              <span className="text-xs uppercase font-bold text-neutral-500 block">
                {campaign.isBarter ? (isHi ? "अवसर प्रकार" : "Opportunity Type") : (isHi ? "प्रस्तावित मानदेय" : "Offered Compensation")}
              </span>
              <span className="text-2xl sm:text-3xl font-black text-black">
                {campaign.isBarter ? (isHi ? "बार्टर स्टे" : "Barter Stay") : `₹${campaign.budget.toLocaleString("en-IN")}`}
              </span>
            </div>

            <div className="text-xs text-neutral-600 space-y-1.5 pt-2 border-t border-neutral-200">
              <p>
                <strong>{isHi ? "आवश्यक क्रिएटर्स:" : "Creators Required:"}</strong> {campaign.creatorsRequired}
              </p>
              <p>
                <strong>{isHi ? "प्राप्त प्रस्ताव:" : "Proposals Received:"}</strong> {campaign.applicationCount} {isHi ? "क्रिएटर्स" : "creators"}
              </p>
            </div>

            {campaign.hasApplied ? (
              <div className="p-3.5 rounded-2xl bg-emerald-100 text-[#004F32] font-bold text-xs text-center">
                ✔ {isHi ? "प्रस्ताव सबमिट हुआ" : "Proposal Submitted"} ({trStatus(campaign.myApplication?.status || "Pending", language)})
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsApplyOpen(true)}
                className="w-full py-3 rounded-full bg-black hover:bg-neutral-800 text-white font-extrabold text-sm transition-colors shadow-xs cursor-pointer"
              >
                {t("camp.submitPitch", "Submit Proposal Pitch")} →
              </button>
            )}

            <p className="text-[11px] text-neutral-500 text-center">
              {isHi ? "आवेदन हेतु सत्यापित Travago क्रिएटर प्रोफ़ाइल आवश्यक है।" : "Requires a verified Travel Creator profile on Travago."}
            </p>
          </div>
        </div>
      </div>

      {/* Proposal Submission Modal */}
      {isApplyOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 space-y-5 relative shadow-2xl animate-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => setIsApplyOpen(false)}
              className="absolute top-5 right-5 p-1 rounded-full text-neutral-400 hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#006B43] bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Campaign Proposal
              </span>
              <h3 className="text-xl font-black text-black mt-1">
                Pitch for {campaign.title}
              </h3>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  Proposed Compensation (₹ INR)
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  value={proposedPrice}
                  onChange={(e) => setProposedPrice(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  Creative Pitch &amp; Experience
                </label>
                <textarea
                  rows={4}
                  required
                  value={pitchMessage}
                  onChange={(e) => setPitchMessage(e.target.value)}
                  placeholder="Explain why you are the best fit, your creative vision, camera gear, and previous similar shoots..."
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  Relevant Portfolio / Reel Links
                </label>
                <input
                  type="text"
                  value={portfolioLinks}
                  onChange={(e) => setPortfolioLinks(e.target.value)}
                  placeholder="e.g. instagram.com/reel/xyz, drive.google.com/folder..."
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsApplyOpen(false)}
                  className="w-1/2 py-2.5 rounded-full border border-neutral-300 font-bold text-neutral-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingProposal}
                  className="w-1/2 py-2.5 rounded-full bg-black text-white font-extrabold hover:bg-neutral-800 transition-colors disabled:opacity-50"
                >
                  {submittingProposal ? "Submitting..." : "Send Proposal →"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
