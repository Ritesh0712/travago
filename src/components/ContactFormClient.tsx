"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldAlert,
} from "lucide-react";
import { LegalPageShell } from "@/components/LegalPageShell";
import { useLanguage } from "@/context/LanguageContext";
import type { PlatformSettings } from "@/lib/platform-settings-types";

export function ContactFormClient({ settings }: { settings: PlatformSettings }) {
  const { language } = useLanguage();
  const isHi = language === "hi";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Booking & Payment Support");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, topic, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send message.");
        return;
      }
      setReferenceId(data.referenceId || "TRV-INQ");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError(
        isHi
          ? "नेटवर्क त्रुटि। कृपया support@travago.in पर ईमेल करें।"
          : "Network error. Please email support@travago.in directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <LegalPageShell
      badge="Contact Us"
      badgeHi="संपर्क करें"
      title="Contact Travago India Support & Grievance Desk"
      titleHi="Travago India सहायता और शिकायत निवारण केंद्र से संपर्क करें"
      subtitle="Questions about trip itineraries, creator bookings, Razorpay escrow payouts, ID verification, or advertising/editorial corrections? Reach our Mumbai desk directly."
      subtitleHi="ट्रिप बुकिंग, क्रिएटर हायरिंग, Razorpay एस्क्रो भुगतान, KYC सत्यापन या किसी संपादकीय सुधार के लिए हमारे मुंबई सहायता केंद्र से सीधे संपर्क करें।"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Channels */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#002B11] text-white rounded-3xl p-6 sm:p-7 space-y-4 shadow-md">
            <h2 className="text-lg font-extrabold text-[#34E0A1]">
              {isHi ? "आधिकारिक संपर्क माध्यम" : "Official Support Channels"}
            </h2>
            <div className="space-y-3.5 text-xs sm:text-sm text-emerald-100/95">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#34E0A1] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">{isHi ? "ईमेल सहायता" : "Email Support"}</p>
                  <a
                    href={`mailto:${settings.supportEmail}`}
                    className="text-[#34E0A1] hover:underline font-semibold"
                  >
                    {settings.supportEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#34E0A1] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">{isHi ? "फ़ोन व सहायता समय" : "Phone & Hours"}</p>
                  <p>{settings.supportPhone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#34E0A1] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">{isHi ? "पंजीकृत कार्यालय" : "Registered Office"}</p>
                  <p>{settings.headquarters}</p>
                </div>
              </div>

              {settings.whatsappUrl && (
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#34E0A1] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">WhatsApp Desk</p>
                    <a
                      href={settings.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#34E0A1] hover:underline font-semibold"
                    >
                      {isHi ? "WhatsApp पर चैट करें →" : "Message on WhatsApp →"}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-white/15 flex items-center gap-2 text-[11px] text-emerald-200">
              <Clock className="w-3.5 h-3.5 text-[#34E0A1] shrink-0" />
              {isHi
                ? "औसत उत्तर समय: कार्यदिवसों में 12–24 घंटे (IST)"
                : "Typical response time: 12–24 business hours (IST)"}
            </div>
          </div>

          <div className="bg-[#F9F9F7] rounded-3xl border border-neutral-200 p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-extrabold text-neutral-900">
              <ShieldAlert className="w-4 h-4 text-[#00AA6C]" />
              {isHi ? "शिकायत अधिकारी व आपातकालीन हेल्पलाइन" : "Grievance & Emergency Helplines"}
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              {isHi
                ? `गोपनीयता, डेटा हटाने या पेमेंट विवाद के लिए विषय में "Grievance" लिखकर ${settings.supportEmail} पर ईमेल करें (${settings.platformName}, GSTIN: ${settings.gstin}).`
                : `For privacy, data deletion, or escrow dispute escalation, email ${settings.supportEmail} with subject "Grievance Officer" (${settings.platformName}, GSTIN: ${settings.gstin}).`}
            </p>
            <div className="pt-2 space-y-1.5 text-xs font-semibold text-neutral-700">
              <p>• {settings.touristHelpline}</p>
              <p>• {settings.emergencyHelpline}</p>
              <p>• {settings.railwayHelpline}</p>
            </div>
          </div>
        </div>

        {/* Right: Interactive Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-sm">
          {referenceId ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#EAFBF4] text-[#00AA6C] flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-neutral-900">
                {isHi ? "संदेश सफलतापूर्वक प्राप्त हुआ!" : "Inquiry Received Successfully!"}
              </h3>
              <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                {isHi
                  ? "हमारी सहायता टीम ने आपका संदेश दर्ज कर लिया है और जल्द ही ईमेल द्वारा संपर्क करेगी।"
                  : "Our Mumbai support desk has logged your inquiry and will reply to your email shortly."}
              </p>
              <div className="inline-block px-4 py-2 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-extrabold text-neutral-800">
                Reference ID: {referenceId}
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setReferenceId("")}
                  className="px-5 py-2 rounded-full bg-[#00AA6C] hover:bg-[#008A57] text-white text-xs font-extrabold transition-colors"
                >
                  {isHi ? "एक और संदेश भेजें" : "Send Another Message"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-neutral-900">
                  {isHi ? "हमें सीधा संदेश भेजें" : "Send Us a Direct Message"}
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  {isHi
                    ? "बुकिंग, क्रिएटर पार्टनरशिप या वेबसाइट सहायता के लिए नीचे फॉर्म भरें।"
                    : "Fill in your inquiry details below for booking help, partnerships, or feedback."}
                </p>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {isHi ? "पूरा नाम *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isHi ? "अपना नाम लिखें" : "Enter your name"}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {isHi ? "ईमेल पता *" : "Email Address *"}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {isHi ? "मोबाइल नंबर (वैकल्पिक)" : "Mobile Number (Optional)"}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {isHi ? "विषय *" : "Inquiry Topic *"}
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 bg-white focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 outline-none"
                  >
                    <option value="Booking & Payment Support">Booking & Payment Support</option>
                    <option value="Trip Planner / Tour Verification">Trip Planner / Tour Verification</option>
                    <option value="Creator & Brand Partnerships">Creator & Brand Partnerships</option>
                    <option value="Privacy / Account Deletion Request">Privacy / Account Deletion Request</option>
                    <option value="Editorial Feedback & Press">Editorial Feedback & Press</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {isHi ? "संदेश *" : "Message *"}
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isHi
                      ? "अपनी समस्या या प्रश्न विस्तार से लिखें..."
                      : "Describe your booking ID, question, or feedback in detail..."
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm text-neutral-900 focus:border-[#00AA6C] focus:ring-2 focus:ring-[#00AA6C]/20 outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full bg-[#00AA6C] hover:bg-[#008A57] disabled:opacity-60 text-white text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting
                  ? isHi
                    ? "भेजा जा रहा है..."
                    : "Sending..."
                  : isHi
                  ? "संदेश भेजें"
                  : "Send Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </LegalPageShell>
  );
}
