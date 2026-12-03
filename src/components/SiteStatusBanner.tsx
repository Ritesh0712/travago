"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  Eye,
  Megaphone,
  ShieldCheck,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

interface BannerSettings {
  announcementEnabled?: boolean;
  announcementText?: string;
  announcementTextHi?: string;
  announcementLink?: string;
  maintenanceMode?: boolean;
  maintenanceMessage?: string;
}

function SiteStatusBannerContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";
  const [settings, setSettings] = useState<BannerSettings | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [adminPreviewMaint, setAdminPreviewMaint] = useState(false);

  const previewParam = searchParams.get("previewMaintenance") === "1";

  useEffect(() => {
    let active = true;
    const loadBanner = async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (active && json.settings) {
          setSettings(json.settings);
        }
      } catch {
        // silent fail
      }
    };
    loadBanner();
    window.addEventListener("travago-settings-updated", loadBanner);
    return () => {
      active = false;
      window.removeEventListener("travago-settings-updated", loadBanner);
    };
  }, [pathname]);

  if (!settings) return null;

  const isAdminRoute =
    pathname.startsWith("/ops-central-9824") || pathname.startsWith("/login");
  const isAdminUser = user?.role === "admin";
  const showMaintenanceScreen =
    (settings.maintenanceMode && !isAdminRoute && !isAdminUser) ||
    ((adminPreviewMaint || previewParam) && isAdminUser);

  if (showMaintenanceScreen) {
    return (
      <div className="fixed inset-0 z-[100] bg-neutral-950 text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-3xl p-8 text-center space-y-5 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-extrabold uppercase tracking-wider">
              {isHi ? "रखरखाव जारी है" : "Scheduled Maintenance"}
            </span>
            <h1 className="text-2xl font-black tracking-tight">
              {isHi ? "हम जल्द ही वापस आ रहे हैं!" : "We'll Be Back Shortly!"}
            </h1>
            <p className="text-sm text-neutral-300 leading-relaxed">
              {settings.maintenanceMessage ||
                "Travago India is undergoing a quick scheduled upgrade. We will be back online shortly!"}
            </p>
          </div>
          {isAdminUser && (
            <div className="pt-2">
              <Link
                href={pathname || "/"}
                onClick={() => setAdminPreviewMaint(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-extrabold hover:bg-neutral-200 transition-colors"
              >
                Exit Maintenance Preview
              </Link>
            </div>
          )}
          <p className="text-xs text-neutral-500">
            Travago India • Razorpay Escrow &amp; Tours
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {settings.maintenanceMode && isAdminUser && !isAdminRoute && (
        <div className="w-full bg-amber-400 text-black text-xs font-extrabold py-2 px-4 text-center flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            Maintenance Mode is LIVE for public visitors (Admin view remains open).
          </span>
          <button
            type="button"
            onClick={() => setAdminPreviewMaint(true)}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black text-white text-[11px] font-bold hover:bg-neutral-800 cursor-pointer"
          >
            <Eye className="w-3 h-3" /> Preview Visitor Screen
          </button>
          <Link href="/ops-central-9824" className="underline text-[11px]">
            Manage in Admin →
          </Link>
        </div>
      )}

      {!dismissed &&
        settings.announcementEnabled &&
        settings.announcementText &&
        !isAdminRoute && (
          <div className="w-full bg-[#002D1E] text-white text-xs py-2 px-4 border-b border-emerald-900/60">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
              <div className="flex-1 flex items-center justify-center gap-2 min-w-0 text-center">
                <Megaphone className="w-3.5 h-3.5 text-[#34E0A1] shrink-0" />
                <span className="font-semibold truncate">
                  {isHi && settings.announcementTextHi
                    ? settings.announcementTextHi
                    : settings.announcementText}
                </span>
                {settings.announcementLink && (
                  <Link
                    href={settings.announcementLink}
                    className="inline-flex items-center gap-1 text-[#34E0A1] font-extrabold hover:underline shrink-0"
                  >
                    {isHi ? "देखें" : "Explore"}
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss announcement"
                className="text-neutral-400 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
    </>
  );
}

export function SiteStatusBanner() {
  return (
    <Suspense fallback={null}>
      <SiteStatusBannerContent />
    </Suspense>
  );
}
