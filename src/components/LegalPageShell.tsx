"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LegalPageShellProps {
  badge: string;
  badgeHi: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

const TRUST_NAV_LINKS = [
  { href: "/about", en: "About Us", hi: "हमारे बारे में" },
  { href: "/contact", en: "Contact Us", hi: "संपर्क करें" },
  { href: "/guides", en: "Travel Guides", hi: "ट्रैवल गाइड्स" },
  { href: "/privacy-policy", en: "Privacy Policy", hi: "गोपनीयता नीति" },
  { href: "/terms", en: "Terms & Conditions", hi: "नियम और शर्तें" },
  { href: "/affiliate-disclosure", en: "Affiliate Disclosure", hi: "एफिलिएट प्रकटीकरण" },
];

export function LegalPageShell({
  badge,
  badgeHi,
  title,
  titleHi,
  subtitle,
  subtitleHi,
  lastUpdated = "December 2026",
  children,
}: LegalPageShellProps) {
  const { language } = useLanguage();
  const isHi = language === "hi";
  const pathname = usePathname();

  return (
    <div className="bg-white text-neutral-900 min-h-screen">
      {/* Editorial Top Banner */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-[#F4FBF8] to-white border-b border-neutral-200/80 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-500">
              <Link
                href="/"
                className="inline-flex items-center gap-1 hover:text-[#006B43] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {isHi ? "होम" : "Home"}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
              <span className="text-[#006B43] font-extrabold">
                {isHi ? badgeHi : badge}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-neutral-200 text-[11px] font-bold text-neutral-600 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
              {isHi ? `अपडेट: ${lastUpdated}` : `Last Updated: ${lastUpdated}`}
            </span>
          </div>

          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-[11px] font-extrabold uppercase tracking-wider">
              {isHi ? badgeHi : badge}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#07241A] leading-tight">
              {isHi ? titleHi : title}
            </h1>
            <p className="text-sm sm:text-base text-[#355246] leading-relaxed">
              {isHi ? subtitleHi : subtitle}
            </p>
          </div>

          {/* Quick Trust & Policy Navigation Pills */}
          <nav
            aria-label="Company and Policy Navigation"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {TRUST_NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all border ${
                    active
                      ? "bg-[#002B11] text-[#34E0A1] border-[#002B11] shadow-xs"
                      : "bg-white text-neutral-700 border-neutral-200 hover:border-[#00AA6C] hover:text-[#006B43]"
                  }`}
                >
                  {isHi ? item.hi : item.en}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {children}
      </section>
    </div>
  );
}
