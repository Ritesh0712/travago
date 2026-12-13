"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Facebook,
  Globe2,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Twitter,
  Youtube,
  Heart,
} from "lucide-react";
import { TravagoLogo } from "./TravagoLogo";
import { useLanguage } from "@/context/LanguageContext";
import { trState } from "@/lib/translations";
import { getStateDirectoryInfo, IndianStateInfo } from "@/lib/india-data";
import {
  DEFAULT_PLATFORM_SETTINGS,
  PlatformSettings,
} from "@/lib/platform-settings-types";

export function Footer() {
  const { language, t } = useLanguage();
  const [settings, setSettings] = useState<PlatformSettings>(
    DEFAULT_PLATFORM_SETTINGS
  );
  const [topDestinations, setTopDestinations] = useState<IndianStateInfo[]>(() =>
    DEFAULT_PLATFORM_SETTINGS.topDestinations
      .slice(0, 7)
      .map((s) => getStateDirectoryInfo(s))
  );

  useEffect(() => {
    let isMounted = true;
    async function loadSettings() {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.settings && isMounted) {
            setSettings((prev) => ({ ...prev, ...data.settings }));
          }
          if (Array.isArray(data.topDestinations) && data.topDestinations.length > 0 && isMounted) {
            setTopDestinations(data.topDestinations.slice(0, 7));
          }
        }
      } catch {
        // use default fallback
      }
    }
    loadSettings();
    window.addEventListener("travago-settings-updated", loadSettings);
    return () => {
      isMounted = false;
      window.removeEventListener("travago-settings-updated", loadSettings);
    };
  }, []);

  const socialLinks = [
    {
      name: "Instagram",
      href: settings.instagramUrl,
      icon: Instagram,
      hoverClass:
        "hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600",
    },
    {
      name: "YouTube",
      href: settings.youtubeUrl,
      icon: Youtube,
      hoverClass: "hover:bg-red-600",
    },
    {
      name: "X (Twitter)",
      href: settings.twitterUrl,
      icon: Twitter,
      hoverClass: "hover:bg-neutral-800",
    },
    {
      name: "LinkedIn",
      href: settings.linkedinUrl,
      icon: Linkedin,
      hoverClass: "hover:bg-blue-600",
    },
    {
      name: "Facebook",
      href: settings.facebookUrl,
      icon: Facebook,
      hoverClass: "hover:bg-blue-700",
    },
    {
      name: "WhatsApp Support",
      href: settings.whatsappUrl,
      icon: MessageCircle,
      hoverClass: "hover:bg-[#25D366]",
    },
  ].filter((item) => Boolean(item.href && item.href.trim()));

  return (
    <footer className="bg-gradient-to-b from-neutral-950 via-[#041108] to-neutral-950 text-neutral-300 border-t border-neutral-800/80 relative overflow-hidden">
      {/* Ambient top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#00AA6C]/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-9 pb-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 pb-6 border-b border-neutral-800/80">
          {/* Brand Info & Socials */}
          <div className="md:col-span-4 space-y-3">
            <Link href="/" className="inline-block" aria-label="Travago Home">
              <TravagoLogo variant="light" showTagline />
            </Link>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm line-clamp-2">
              {language === "hi"
                ? settings.footerDescriptionHi || DEFAULT_PLATFORM_SETTINGS.footerDescriptionHi
                : settings.footerDescription || DEFAULT_PLATFORM_SETTINGS.footerDescription}
            </p>

            {/* Social Links Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${social.name}`}
                    className={`w-8 h-8 rounded-full bg-neutral-900/90 border border-neutral-800 ${social.hoverClass} text-neutral-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>

            {/* Contact details */}
            <div className="space-y-1 text-[11px] text-neutral-400 pt-2 border-t border-neutral-900">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3 h-3 text-[#34E0A1] shrink-0 mt-0.5" />
                <span>
                  {settings.headquarters ||
                    DEFAULT_PLATFORM_SETTINGS.headquarters}
                </span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-[#34E0A1] shrink-0" />
                <span>
                  {settings.supportPhone ||
                    DEFAULT_PLATFORM_SETTINGS.supportPhone}
                </span>
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-[#34E0A1] shrink-0" />
                <span>
                  {settings.supportEmail ||
                    DEFAULT_PLATFORM_SETTINGS.supportEmail}{" "}
                  &bull; GSTIN:{" "}
                  {settings.gstin || DEFAULT_PLATFORM_SETTINGS.gstin}
                </span>
              </p>
            </div>
          </div>

          {/* Destinations Column (Dynamic + Admin Managed) */}
          <div className="md:col-span-3 space-y-2">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-neon-dark">
              {t("footer.topDest", "Top Destinations")}
            </h3>
            <ul className="space-y-1.5 text-xs text-neutral-400">
              {topDestinations.slice(0, 5).map((dest) => {
                const topHubs = dest.hubs
                  .split(",")
                  .slice(0, 2)
                  .map((h) => h.trim())
                  .filter(Boolean)
                  .join(", ");
                return (
                  <li key={dest.state}>
                    <Link
                      href={`/creators?state=${encodeURIComponent(dest.state)}`}
                      className="hover:text-[#34E0A1] transition-colors inline-block"
                    >
                      {trState(dest.state, language)}
                      {topHubs ? ` (${topHubs})` : ""}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Marketplace Services Column */}
          <div className="md:col-span-2 space-y-2">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-neon-dark">
              {t("footer.marketplace", "Marketplace")}
            </h3>
            <ul className="space-y-1.5 text-xs text-neutral-400">
              <li>
                <Link
                  href="/creators"
                  className="hover:text-[#34E0A1] transition-colors inline-block"
                >
                  {t("home.cardCreators", "Travel Creators")}
                </Link>
              </li>
              <li>
                <Link
                  href="/trips"
                  className="hover:text-[#34E0A1] transition-colors inline-block"
                >
                  {t("home.cardTrips", "Multi-Day Trips & Yatras")}
                </Link>
              </li>
              <li>
                <Link
                  href="/campaigns"
                  className="hover:text-[#34E0A1] transition-colors inline-block"
                >
                  {language === "hi" ? "ब्रांड अभियान" : "Brand Campaigns"}
                </Link>
              </li>
              <li>
                <Link
                  href="/sponsored-trips"
                  className="hover:text-[#34E0A1] transition-colors inline-block"
                >
                  {language === "hi" ? "स्पॉन्सर्ड रिसॉर्ट ट्रिप्स" : "Sponsored Resort Trips"}
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="hover:text-[#34E0A1] transition-colors inline-block"
                >
                  {language === "hi" ? "ट्रैवल गियर शॉप" : "Travel Gear Shop"}
                </Link>
              </li>
              <li>
                <Link
                  href="/creator/register"
                  className="hover:text-[#34E0A1] transition-colors inline-block"
                >
                  {t("home.joinCreatorCta", "Join as Creator")}
                </Link>
              </li>
              <li>
                <Link
                  href="/join/planner"
                  className="hover:text-[#34E0A1] transition-colors inline-block"
                >
                  {language === "hi" ? "ट्रिप प्लानर आवेदन" : "Apply as Trip Planner"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Helplines Column */}
          <div className="md:col-span-3 space-y-2">
            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-neon-dark">
              {t("footer.helplines", "Safety & Official Helplines")}
            </h3>
            <div className="space-y-1.5 text-[11px]">
              <div className="px-3 py-2 rounded-xl bg-neutral-900/80 border border-neutral-800/90 hover:border-[#34E0A1]/40 transition-colors">
                <p className="font-bold text-white leading-tight">
                  {t("footer.ministry", "Ministry of Tourism (Incredible India)")}
                </p>
                <p className="text-[#34E0A1] font-extrabold mt-0.5">
                  {settings.touristHelpline ||
                    DEFAULT_PLATFORM_SETTINGS.touristHelpline}
                </p>
              </div>
              <div className="px-3 py-2 rounded-xl bg-neutral-900/80 border border-neutral-800/90 hover:border-[#34E0A1]/40 transition-colors">
                <p className="font-bold text-white leading-tight">
                  {t("footer.emergency", "National Emergency (Police, Medical, Fire)")}
                </p>
                <p className="text-[#34E0A1] font-extrabold mt-0.5">
                  {settings.emergencyHelpline ||
                    DEFAULT_PLATFORM_SETTINGS.emergencyHelpline}
                </p>
              </div>
              <div className="px-3 py-2 rounded-xl bg-neutral-900/80 border border-neutral-800/90 hover:border-[#34E0A1]/40 transition-colors">
                <p className="font-bold text-white leading-tight">
                  {t("footer.railways", "Indian Railways (IRCTC / RailMadad)")}
                </p>
                <p className="text-[#34E0A1] font-extrabold mt-0.5">
                  {settings.railwayHelpline ||
                    DEFAULT_PLATFORM_SETTINGS.railwayHelpline}
                </p>
              </div>

              <div className="pt-0.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/60 border border-[#34E0A1]/40 text-[#34E0A1] text-[10px] font-extrabold shadow-[0_0_12px_rgba(52,224,161,0.18)]">
                  <ShieldCheck className="w-3 h-3 text-[#34E0A1]" />
                  {settings.paymentGatewayProvider ||
                    "Razorpay & Travago Pay Secure"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Company & Legal Compliance Strip */}
        <div className="py-4 border-b border-neutral-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-neon-dark">
            {language === "hi" ? "कंपनी और नीतियां:" : "Company & Policies:"}
          </span>
          <nav
            aria-label="Legal and Company Links"
            className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-neutral-300 font-semibold"
          >
            <Link href="/about" className="hover:text-[#34E0A1] transition-colors">
              {language === "hi" ? "हमारे बारे में (About Us)" : "About Us"}
            </Link>
            <Link href="/contact" className="hover:text-[#34E0A1] transition-colors">
              {language === "hi" ? "संपर्क करें (Contact Us)" : "Contact Us"}
            </Link>
            <Link href="/guides" className="hover:text-[#34E0A1] transition-colors">
              {language === "hi" ? "ट्रैवल गाइड्स" : "Travel Guides"}
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#34E0A1] transition-colors">
              {language === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}
            </Link>
            <Link href="/terms" className="hover:text-[#34E0A1] transition-colors">
              {language === "hi" ? "नियम व शर्तें" : "Terms & Conditions"}
            </Link>
            <Link href="/affiliate-disclosure" className="hover:text-[#34E0A1] transition-colors">
              {language === "hi" ? "एफिलिएट प्रकटीकरण" : "Affiliate Disclosure"}
            </Link>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-neutral-500">
          <p className="flex items-center gap-1.5">
            &copy; {new Date().getFullYear()}{" "}
            {settings.copyrightText ||
              `${settings.platformName || "Travago India Technologies Pvt. Ltd."}. All rights reserved.`}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-neutral-400">
            <span className="flex items-center gap-1 text-neutral-300">
              <Globe2 className="w-3.5 h-3.5 text-[#34E0A1]" />
              {t("footer.currency", "Currency:")} {settings.currency || "INR (₹)"}
            </span>
            <span>&bull;</span>
            <span>IST (UTC+05:30)</span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              {t("footer.madeInIndia", "100% Made in India")}{" "}
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
