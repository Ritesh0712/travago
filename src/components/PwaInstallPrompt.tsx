"use client";

import React, { useState, useEffect } from "react";
import { Download, X, Smartphone, Sparkles, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function PwaInstallPrompt() {
  const { language } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    // 1. Register Service Worker
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("PWA Service Worker registered:", reg.scope);
        })
        .catch((err) => {
          console.warn("Service Worker registration failed:", err);
        });
    }

    // 2. Check if already installed / standalone mode
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone;

    if (isStandalone) {
      setInstalled(true);
      return;
    }

    // 3. Check if user dismissed recently
    try {
      const dismissed = localStorage.getItem("travago_pwa_dismissed");
      if (dismissed && Date.now() - Number(dismissed) < 7 * 24 * 60 * 60 * 1000) {
        return;
      }
    } catch {
      // ignore
    }

    // 4. Listen for beforeinstallprompt event
    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Wait 3 seconds before showing prompt to not interrupt immediate user flow
      setTimeout(() => setShowPrompt(true), 3000);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    window.addEventListener("appinstalled", () => {
      setInstalled(true);
      setShowPrompt(false);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setInstalled(true);
    }
    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    try {
      localStorage.setItem("travago_pwa_dismissed", String(Date.now()));
    } catch {
      // ignore
    }
  };

  if (!showPrompt || installed) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-md z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-neutral-900/95 backdrop-blur-xl border border-neutral-700/80 rounded-3xl p-4 sm:p-5 shadow-2xl text-white flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-[#00AA6C] text-black flex items-center justify-center shrink-0 shadow-md">
            <Smartphone className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h4 className="font-extrabold text-white text-sm truncate font-display">
                {language === "hi" ? "Travago ऐप इंस्टॉल करें" : "Install Travago App"}
              </h4>
              <span className="px-2 py-0.5 rounded-full bg-[#00AA6C]/20 text-[#34E0A1] text-[10px] font-black uppercase">
                PWA
              </span>
            </div>
            <p className="text-xs text-neutral-300 truncate mt-0.5">
              {language === "hi" ? "1-टैप एक्सेस, ऑफलाइन टिकट व रील्स" : "1-tap access, offline booking tickets & reels."}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleInstallClick}
            className="px-4 py-2 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs shadow-md transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> {language === "hi" ? "इंस्टॉल" : "Install"}
          </button>
          <button
            onClick={handleDismiss}
            aria-label="Dismiss install banner"
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
