"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  Camera,
  CheckCircle2,
  Compass,
  Globe2,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { LegalPageShell } from "@/components/LegalPageShell";
import { useLanguage } from "@/context/LanguageContext";
import type { PlatformSettings } from "@/lib/platform-settings-types";

export function AboutPageClient({ settings }: { settings: PlatformSettings }) {
  const { language } = useLanguage();
  const isHi = language === "hi";

  const pillars = [
    {
      icon: Users,
      title: "For Travellers & Pilgrims",
      titleHi: "यात्रियों और श्रद्धालुओं के लिए",
      desc: "Book verified multi-day yatra circuits (Kedarnath, Spiti Valley, Meghalaya), connect with local storytellers, and explore destination insights across India.",
      descHi: "सत्यापित बहु-दिवसीय यात्रा सर्किट (केदारनाथ, स्पीति वैली, मेघालय) बुक करें, स्थानीय क्रिएटर्स से जुड़ें और पूरे भारत के गंतव्य देखें।",
    },
    {
      icon: Camera,
      title: "For Travel Creators & Drone Pilots",
      titleHi: "ट्रैवल क्रिएटर्स व ड्रोन पायलट्स के लिए",
      desc: `Showcase curated destination portfolios across all 36 Indian states & UTs and keep ${settings.creatorEarningsRate}% of package revenue via milestone escrow.`,
      descHi: `भारत के सभी 36 राज्यों व UT में अपना पोर्टफोलियो दिखाएं और एस्क्रो सुरक्षा के साथ बुकिंग कमाई का ${settings.creatorEarningsRate}% हिस्सा पाएं।`,
    },
    {
      icon: Building2,
      title: "For Boutique Hotels & Travel Brands",
      titleHi: "होटल्स और ट्रैवल ब्रांड्स के लिए",
      desc: "Publish paid brand campaigns or sponsored resort stays, review creator applications in one dashboard, and release funds only after deliverables are approved.",
      descHi: "पेड ब्रांड अभियान या स्पॉन्सर्ड स्टे पब्लिश करें, एक डैशबोर्ड में आवेदन देखें और काम की स्वीकृति के बाद ही भुगतान जारी करें।",
    },
    {
      icon: Compass,
      title: "For Verified Tour Planners",
      titleHi: "सत्यापित टूर प्लानर्स के लिए",
      desc: "Licensed Himalayan, desert, and coastal tour operators submit ID/MSME verification to publish inspected day-by-day group itineraries.",
      descHi: "लाइसेंस प्राप्त टूर ऑपरेटर ID/MSME सत्यापन के बाद दैनिक विवरण सहित अपने ग्रुप टूर पैकेज पब्लिश कर सकते हैं।",
    },
  ];

  return (
    <LegalPageShell
      badge="About Travago India"
      badgeHi="Travago India के बारे में"
      title="Connecting India's Explorers, Visual Storytellers & Verified Tour Captains"
      titleHi="भारत के यात्रियों, ट्रैवल क्रिएटर्स और सत्यापित टूर प्लानर्स का विश्वसनीय मंच"
      subtitle="Built in India for all 36 States and Union Territories—combining destination discovery, vetted multi-day circuits, creator bookings, and Razorpay-secured checkout."
      subtitleHi="सभी 36 राज्यों और केंद्रशासित प्रदेशों के लिए भारत में निर्मित — जहां गंतव्य खोज, बहु-दिवसीय टूर, क्रिएटर बुकिंग और सुरक्षित भुगतान एक साथ मिलते हैं।"
    >
      <div className="space-y-10">
        {/* Mission & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#F9F9F7] rounded-3xl border border-neutral-200/90 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#07241A]">
              {isHi ? "हमारा उद्देश्य और कहानी" : "Our Mission & Editorial Approach"}
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              {isHi
                ? `${settings.platformName} की शुरुआत एक सीधी समस्या को हल करने के लिए हुई: भारत में यात्रा करने वाले लोगों को पहाड़ी और विरासत मार्गों के लिए स्पष्ट, व्यावहारिक जानकारी और विश्वसनीय स्थानीय विशेषज्ञ ढूंढने में कठिनाई होती थी।`
                : `${settings.platformName} was founded to solve a real gap in Indian travel: explorers heading to remote valleys, pilgrimage routes, and heritage cities struggled to find practical route clarity alongside trustworthy local photographers and tour captains.`}
            </p>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              {isHi
                ? "हमारा प्लेटफॉर्म यात्रियों के लिए स्पष्ट क्षेत्रीय जानकारी, पारदर्शी मूल्य निर्धारण, अनिवार्य मोबाइल-आधारित अकाउंट सुरक्षा और एस्क्रो-समर्थित बुकिंग वर्कफ़्लो को एक जगह लाता है।"
                : `Today, Travago pairs verified multi-day tour itineraries and seasonal planning insights with a creator marketplace covering all 36 Indian States and Union Territories. Every public tour listing, partner planner application, and document verification passes through human review before going live.`}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#002B11] text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#34E0A1] text-xs font-extrabold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              {isHi ? "प्लेटफॉर्म पारदर्शिता" : "Platform Transparency"}
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold">
              {isHi ? "पंजीकृत कंपनी विवरण" : "Registered Entity Details"}
            </h3>
            <div className="space-y-2.5 text-xs sm:text-sm text-emerald-100/90">
              <p>
                <strong className="text-white">{isHi ? "कंपनी:" : "Entity:"}</strong>{" "}
                {settings.platformName}
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#34E0A1] shrink-0 mt-0.5" />
                <span>{settings.headquarters}</span>
              </p>
              <p>
                <strong className="text-white">GSTIN:</strong> {settings.gstin}
              </p>
              <p>
                <strong className="text-white">{isHi ? "सहायता ईमेल:" : "Support Email:"}</strong>{" "}
                {settings.supportEmail}
              </p>
              <p>
                <strong className="text-white">{isHi ? "एस्क्रो सुरक्षा विंडो:" : "Escrow Protection:"}</strong>{" "}
                {settings.escrowWindowHours} Hours ({settings.paymentGatewayProvider})
              </p>
            </div>
          </div>
        </div>

        {/* Four Ecosystem Pillars */}
        <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#07241A]">
            {isHi ? "Travago इकोसिस्टम कैसे काम करता है" : "How Travago Serves Every Side of Travel"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-3xl border border-neutral-200 p-6 space-y-3 shadow-xs hover:border-[#00AA6C]/50 transition-colors"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#EAFBF4] text-[#006B43] flex items-center justify-center border border-emerald-200/70">
                    <Icon className="w-5 h-5 text-[#00AA6C]" />
                  </div>
                  <h3 className="text-lg font-extrabold text-neutral-900">
                    {isHi ? pillar.titleHi : pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {isHi ? pillar.descHi : pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trust Standards */}
        <div className="bg-[#F2F1EC] rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#006B43] font-extrabold text-sm">
            <Globe2 className="w-5 h-5" />
            {isHi ? "सुरक्षा और संपादकीय मानक" : "Safety, Verification & Editorial Standards"}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-neutral-700">
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 space-y-1.5">
              <div className="flex items-center gap-1.5 font-extrabold text-neutral-900">
                <CheckCircle2 className="w-4 h-4 text-[#00AA6C]" />
                {isHi ? "अनिवार्य मोबाइल और KYC" : "Mandatory Mobile & KYC"}
              </div>
              <p className="text-neutral-600 leading-relaxed">
                {isHi
                  ? "सभी लॉगिन में 10-अंकों का मोबाइल नंबर आवश्यक है, और पार्टनर्स को सरकारी/पोर्टफोलियो सत्यापन से गुजरना होता है।"
                  : "Public accounts verify a 10-digit Indian mobile number, and verified badges require document review by Travago Operations."}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 space-y-1.5">
              <div className="flex items-center gap-1.5 font-extrabold text-neutral-900">
                <CheckCircle2 className="w-4 h-4 text-[#00AA6C]" />
                {isHi ? "स्पष्ट मूल्य व GST बिलिंग" : "Transparent INR Pricing"}
              </div>
              <p className="text-neutral-600 leading-relaxed">
                {isHi
                  ? `सारी कीमतें स्पष्ट रूप से INR (${settings.currency}) में दिखती हैं और टूर पर ${settings.tripGstRate}% व क्रिएटर सेवाओं पर ${settings.creatorGstRate}% लागू GST दिखाया जाता है।`
                  : `All packages display clear ${settings.currency} totals upfront with itemized taxes (${settings.tripGstRate}% trips, ${settings.creatorGstRate}% creator shoots).`}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 space-y-1.5">
              <div className="flex items-center gap-1.5 font-extrabold text-neutral-900">
                <CheckCircle2 className="w-4 h-4 text-[#00AA6C]" />
                {isHi ? "सत्यापित स्थानीय नेटवर्क" : "Verified Pan-India Network"}
              </div>
              <p className="text-neutral-600 leading-relaxed">
                {isHi
                  ? "सभी टूर पैकेज, क्रिएटर पोर्टफोलियो और क्षेत्रीय जानकारी यात्रियों की सुरक्षा को ध्यान में रखकर जांचे जाते हैं।"
                  : "All tour listings, creator portfolios, and destination notes are reviewed to help travellers plan safely across India."}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/trips"
              className="px-5 py-2.5 rounded-full bg-[#00AA6C] hover:bg-[#008A57] text-white text-xs font-extrabold transition-colors"
            >
              {isHi ? "यात्राएं व टूर देखें" : "Explore Trips & Yatras"} →
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-300 text-xs font-extrabold transition-colors"
            >
              {isHi ? "हमसे संपर्क करें" : "Contact Travago Support"}
            </Link>
          </div>
        </div>
      </div>
    </LegalPageShell>
  );
}
