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
import {
  DEFAULT_PLATFORM_SETTINGS,
  PlatformSettings,
} from "@/lib/platform-settings-types";

export function Footer() {
  const [settings, setSettings] = useState<PlatformSettings>(
    DEFAULT_PLATFORM_SETTINGS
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
        }
      } catch {
        // use default fallback
      }
    }
    loadSettings();
    return () => {
      isMounted = false;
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-neutral-800/80">
          {/* Brand Info & Socials */}
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-block" aria-label="Travago Home">
              <TravagoLogo variant="light" showTagline />
            </Link>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              {settings.footerDescription ||
                DEFAULT_PLATFORM_SETTINGS.footerDescription}
            </p>

            {/* Social Links Strip */}
            <div className="space-y-2 pt-1">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-400">
                Follow Travago India
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow us on ${social.name}`}
                      className={`w-9 h-9 rounded-full bg-neutral-900/90 border border-neutral-800 ${social.hoverClass} text-neutral-400 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-sm`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-2 text-xs text-neutral-400 pt-2 border-t border-neutral-900">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#34E0A1] shrink-0 mt-0.5" />
                <span>
                  {settings.headquarters ||
                    DEFAULT_PLATFORM_SETTINGS.headquarters}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#34E0A1] shrink-0" />
                <span>
                  {settings.supportPhone ||
                    DEFAULT_PLATFORM_SETTINGS.supportPhone}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#34E0A1] shrink-0" />
                <span>
                  {settings.supportEmail ||
                    DEFAULT_PLATFORM_SETTINGS.supportEmail}{" "}
                  &bull; GSTIN:{" "}
                  {settings.gstin || DEFAULT_PLATFORM_SETTINGS.gstin}
                </span>
              </p>
            </div>
          </div>

          {/* Destinations Column */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#34E0A1]">
              Top Destinations
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              <li>
                <Link
                  href="/creators?state=Rajasthan"
                  className="hover:text-white transition-colors"
                >
                  Rajasthan (Jaipur, Udaipur, Jodhpur)
                </Link>
              </li>
              <li>
                <Link
                  href="/creators?state=Kerala"
                  className="hover:text-white transition-colors"
                >
                  Kerala (Munnar, Alleppey Backwaters)
                </Link>
              </li>
              <li>
                <Link
                  href="/trips"
                  className="hover:text-white transition-colors"
                >
                  Uttarakhand (Kedarnath &amp; Rishikesh)
                </Link>
              </li>
              <li>
                <Link
                  href="/creators?state=Himachal%20Pradesh"
                  className="hover:text-white transition-colors"
                >
                  Himachal Pradesh (Manali, Spiti Valley)
                </Link>
              </li>
              <li>
                <Link
                  href="/creators?state=Ladakh"
                  className="hover:text-white transition-colors"
                >
                  Ladakh (Leh, Nubra Valley, Pangong)
                </Link>
              </li>
              <li>
                <Link
                  href="/creators?state=Goa"
                  className="hover:text-white transition-colors"
                >
                  Goa (Panaji, Coastal Beach Shoots)
                </Link>
              </li>
              <li>
                <Link
                  href="/creators?state=Jammu%20and%20Kashmir"
                  className="hover:text-white transition-colors"
                >
                  Kashmir (Gulmarg, Dal Lake, Pahalgam)
                </Link>
              </li>
            </ul>
          </div>

          {/* Marketplace Services Column */}
          <div className="md:col-span-2 space-y-3.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#34E0A1]">
              Marketplace
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-400">
              <li>
                <Link
                  href="/creators"
                  className="hover:text-white transition-colors"
                >
                  Travel Creators
                </Link>
              </li>
              <li>
                <Link
                  href="/trips"
                  className="hover:text-white transition-colors"
                >
                  Multi-Day Trips &amp; Yatras
                </Link>
              </li>
              <li>
                <Link
                  href="/campaigns"
                  className="hover:text-white transition-colors"
                >
                  Brand Campaigns
                </Link>
              </li>
              <li>
                <Link
                  href="/sponsored-trips"
                  className="hover:text-white transition-colors"
                >
                  Sponsored Resort Trips
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="hover:text-white transition-colors"
                >
                  Travel Gear Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/creator/register"
                  className="hover:text-white transition-colors"
                >
                  Join as Creator
                </Link>
              </li>
              <li>
                <Link
                  href="/business/register"
                  className="hover:text-white transition-colors"
                >
                  Partner as Brand / Hotel
                </Link>
              </li>
              <li>
                <Link
                  href="/join/planner"
                  className="hover:text-white transition-colors"
                >
                  Apply as Trip Planner
                </Link>
              </li>
              <li>
                <Link
                  href="/marketplace/bookings"
                  className="hover:text-white transition-colors"
                >
                  My Bookings &amp; Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Helplines Column */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#34E0A1]">
              Safety &amp; Official Helplines
            </h3>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-2xl bg-neutral-900/80 border border-neutral-800/90 space-y-0.5 hover:border-neutral-700 transition-colors">
                <p className="font-bold text-white text-[11px]">
                  Ministry of Tourism (Incredible India)
                </p>
                <p className="text-[#34E0A1] font-extrabold">
                  {settings.touristHelpline ||
                    DEFAULT_PLATFORM_SETTINGS.touristHelpline}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-neutral-900/80 border border-neutral-800/90 space-y-0.5 hover:border-neutral-700 transition-colors">
                <p className="font-bold text-white text-[11px]">
                  National Emergency (Police, Medical, Fire)
                </p>
                <p className="text-[#34E0A1] font-extrabold">
                  {settings.emergencyHelpline ||
                    DEFAULT_PLATFORM_SETTINGS.emergencyHelpline}
                </p>
              </div>
              <div className="p-3 rounded-2xl bg-neutral-900/80 border border-neutral-800/90 space-y-0.5 hover:border-neutral-700 transition-colors">
                <p className="font-bold text-white text-[11px]">
                  Indian Railways (IRCTC / RailMadad)
                </p>
                <p className="text-[#34E0A1] font-extrabold">
                  {settings.railwayHelpline ||
                    DEFAULT_PLATFORM_SETTINGS.railwayHelpline}
                </p>
              </div>

              <div className="pt-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-800/40 text-[#34E0A1] text-[11px] font-extrabold">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
                  {settings.paymentGatewayProvider ||
                    "Razorpay & Travago Pay Secure"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="flex items-center gap-1.5">
            &copy; {new Date().getFullYear()}{" "}
            {settings.copyrightText ||
              `${settings.platformName || "Travago India Technologies Pvt. Ltd."}. All rights reserved.`}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-neutral-400">
            <span className="flex items-center gap-1 text-neutral-300">
              <Globe2 className="w-3.5 h-3.5 text-[#34E0A1]" />
              Currency: {settings.currency || "INR (₹)"}
            </span>
            <span>&bull;</span>
            <span>IST (UTC+05:30)</span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              100% Made in India{" "}
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
