"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  Building2,
  Calendar,
  Camera,
  Compass,
  FileCheck,
  LayoutDashboard,
  LogOut,
  Map as MapIcon,
  MapPin,
  Menu,
  MessageSquare,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User,
  X,
  Globe,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { TravagoLogo } from "./TravagoLogo";
import {
  ALL_INDIAN_CITIES,
  ALL_INDIAN_STATES_AND_UTS,
} from "@/lib/india-data";
import { DEFAULT_PLATFORM_SETTINGS } from "@/lib/platform-settings-types";

export function Navbar() {
  const { user, loading, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Sticky Search Animation State (Scroll-Triggered across ALL pages)
  const [isScrolled, setIsScrolled] = useState(false);
  const [navQuery, setNavQuery] = useState("");
  const [showNavSuggestions, setShowNavSuggestions] = useState(false);
  const [trendingItems, setTrendingItems] = useState(
    DEFAULT_PLATFORM_SETTINGS.trendingSearchItems
  );
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const loadTrending = async () => {
      try {
        const res = await fetch("/api/settings", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (
          active &&
          Array.isArray(json.settings?.trendingSearchItems) &&
          json.settings.trendingSearchItems.length > 0
        ) {
          setTrendingItems(json.settings.trendingSearchItems);
        }
      } catch {
        // ignore, use default
      }
    };
    loadTrending();
    window.addEventListener("travago-settings-updated", loadTrending);
    return () => {
      active = false;
      window.removeEventListener("travago-settings-updated", loadTrending);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // On homepage, only show sticky search after scrolling past the hero slider + search bar (~740px)
      // On all other pages, threshold is when scrolling past page header (~120px)
      const threshold = pathname === "/" ? 740 : 120;
      const scrolled = window.scrollY > threshold;
      setIsScrolled(scrolled);
      if (!scrolled) {
        setShowNavSuggestions(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Click outside to close suggestion popup
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setShowNavSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset states on route change
  useEffect(() => {
    setMobileOpen(false);
    setShowNavSuggestions(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  };

  const navLinks = [
    { href: "/", label: t("nav.discover") },
    { href: "/shop", label: t("nav.shop"), icon: ShoppingBag },
    { href: "/trips", label: t("nav.trips"), icon: MapIcon },
    { href: "/creators", label: t("nav.creators"), icon: Camera },
    { href: "/campaigns", label: t("nav.campaigns"), icon: Sparkles },
    { href: "/guides", label: language === "hi" ? "गाइड्स" : "Guides", icon: BookOpen },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // Live suggestions for the navbar search
  const liveNavSuggestions = useMemo(() => {
    const q = navQuery.trim().toLowerCase();
    if (!q || q.length < 2) {
      // Live Admin-configurable trending quick destinations
      return trendingItems.map((item) => ({
        name: item.name,
        type: item.type,
        href: item.href,
        icon: item.href.includes("/trips")
          ? Calendar
          : item.href.includes("/sponsored")
          ? Sparkles
          : item.href.includes("city=")
          ? MapPin
          : Camera,
      }));
    }

    const matchedStates = ALL_INDIAN_STATES_AND_UTS.filter((s) =>
      s.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((name) => ({
        name,
        type: "State / UT",
        href: `/creators?state=${encodeURIComponent(name)}`,
        icon: MapPin,
      }));

    const matchedCities = ALL_INDIAN_CITIES.filter((c) =>
      c.toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((name) => ({
        name,
        type: "City Destination",
        href: `/creators?city=${encodeURIComponent(name)}`,
        icon: MapPin,
      }));

    return [...matchedStates, ...matchedCities];
  }, [navQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = navQuery.trim();
    if (!q) return;
    setShowNavSuggestions(false);
    router.push(`/creators?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md isolate transition-all duration-200 ${
          isScrolled
            ? "shadow-md border-b border-neutral-200"
            : "shadow-2xs border-b border-neutral-200/80"
        }`}
      >
      {/* Main Sticky Tripadvisor-style Navigation */}
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
        <div className="h-[68px] flex items-center justify-between gap-2">
          {/* Left: Logo + Sticky Search */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link href="/" className="shrink-0" aria-label="Travago Home">
              <TravagoLogo variant="dark" showTagline={false} />
            </Link>

            {/* Animated Tripadvisor-Style Sticky Search Bar */}
            <div
              ref={searchContainerRef}
              className={`hidden lg:block transition-all duration-300 ease-out origin-left shrink-0 relative z-30 ${
                isScrolled
                  ? "w-[150px] xl:w-[180px] opacity-100 scale-100"
                  : "w-0 opacity-0 scale-95 pointer-events-none overflow-hidden"
              }`}
            >
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={navQuery}
                onChange={(e) => {
                  setNavQuery(e.target.value);
                  setShowNavSuggestions(true);
                }}
                onFocus={() => setShowNavSuggestions(true)}
                placeholder={t("nav.searchPlaceholder", "Search destinations, creators, trips...")}
                aria-label="Search across India"
                className="w-full pl-9 pr-8 py-2 rounded-full border border-neutral-300 bg-[#F2F1EC] hover:bg-white focus:bg-white text-xs sm:text-sm font-semibold text-black placeholder:text-neutral-500 outline-none focus:border-black focus:ring-2 focus:ring-[#00AA6C]/25 transition-all shadow-2xs"
              />
              {navQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setNavQuery("");
                    setShowNavSuggestions(false);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            {/* Live Auto-Suggest Popup */}
            {showNavSuggestions && liveNavSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="p-2 border-b border-neutral-100 bg-neutral-50/80 flex items-center justify-between text-[11px] font-bold text-neutral-500 uppercase tracking-wider px-3">
                  <span>{navQuery ? "Matching Destinations" : "Trending Destinations"}</span>
                  <button
                    type="button"
                    onClick={() => setShowNavSuggestions(false)}
                    className="text-neutral-400 hover:text-black"
                  >
                    Close
                  </button>
                </div>
                <div className="p-1.5 divide-y divide-neutral-100 max-h-72 overflow-y-auto">
                  {liveNavSuggestions.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setNavQuery(item.name);
                        setShowNavSuggestions(false);
                        router.push(item.href);
                      }}
                      className="w-full text-left px-3.5 py-2 rounded-xl hover:bg-[#EAFBF4] transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <item.icon className="w-4 h-4 text-[#006B43] shrink-0" />
                        <span className="text-xs sm:text-sm font-bold text-black group-hover:text-[#004F32] truncate">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-neutral-100 group-hover:bg-white text-neutral-600 shrink-0 ml-2">
                        {item.type}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>

          {/* Center Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 shrink-0 font-display">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-[13px] font-bold tracking-[0.015em] whitespace-nowrap shrink-0 transition-all duration-200 flex items-center gap-1.5 ${
                  isActive(link.href)
                    ? "bg-[#002B11] text-[#34E0A1] shadow-xs ring-1 ring-[#34E0A1]/50"
                    : "text-[#0D281E] hover:text-[#007A4D] hover:bg-[#EAFBF4]/80"
                }`}
              >
                {link.icon && <link.icon className="w-3.5 h-3.5 shrink-0 hidden 2xl:inline" />}
                {link.label}
              </Link>
            ))}

            {user && (
              <>
                {/* Creator Studio Pill */}
                {(user.role === "creator" || user.creatorProfileId) && (
                  <Link
                    href="/creator/dashboard"
                    className={`px-3 py-1.5 rounded-full text-[13px] font-bold tracking-[0.015em] whitespace-nowrap shrink-0 transition-all duration-200 flex items-center gap-1 ${
                      isActive("/creator/dashboard")
                        ? "bg-[#002B11] text-[#34E0A1] border border-[#34E0A1]/50"
                        : "text-[#006B43] bg-[#EAFBF4]/70 hover:bg-[#EAFBF4]"
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5 shrink-0 text-[#00AA6C] hidden 2xl:inline" />
                    {t("nav.creatorStudio", "Creator Studio")}
                  </Link>
                )}

                {/* Brand / Hotel Dashboard Pill */}
                {(user.role === "business" || user.businessProfileId) && (
                  <Link
                    href="/business/dashboard"
                    className={`px-3 py-1.5 rounded-full text-[13px] font-bold tracking-[0.015em] whitespace-nowrap shrink-0 transition-all duration-200 flex items-center gap-1 ${
                      isActive("/business/dashboard")
                        ? "bg-purple-900 text-purple-100 border border-purple-400"
                        : "text-purple-800 bg-purple-50 hover:bg-purple-100"
                    }`}
                  >
                    <Building2 className="w-3.5 h-3.5 shrink-0 text-purple-600 hidden 2xl:inline" />
                    {t("nav.brandDashboard", "Brand Dashboard")}
                  </Link>
                )}

                {/* Bookings */}
                <Link
                  href="/marketplace/bookings"
                  className={`px-3 py-1.5 rounded-full text-[13px] font-bold tracking-[0.015em] whitespace-nowrap shrink-0 transition-all duration-200 flex items-center gap-1 ${
                    isActive("/marketplace/bookings")
                      ? "bg-[#002B11] text-[#34E0A1] shadow-xs ring-1 ring-[#34E0A1]/50"
                      : "text-[#0D281E] hover:text-[#007A4D] hover:bg-[#EAFBF4]/80"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0 hidden 2xl:inline text-neutral-500" />
                  {t("nav.bookings", "Bookings")}
                </Link>

                {/* Profile Tab */}
                <Link
                  href="/profile"
                  className={`px-3 py-1.5 rounded-full text-[13px] font-bold tracking-[0.015em] whitespace-nowrap shrink-0 transition-all duration-200 flex items-center gap-1 ${
                    isActive("/profile")
                      ? "bg-[#002B11] text-[#34E0A1] shadow-xs ring-1 ring-[#34E0A1]/50"
                      : "text-[#0D281E] hover:text-[#007A4D] hover:bg-[#EAFBF4]/80"
                  }`}
                >
                  <User className="w-3.5 h-3.5 shrink-0 hidden 2xl:inline text-[#00AA6C]" />
                  {language === "hi" ? "प्रोफ़ाइल" : "Profile"}
                </Link>
              </>
            )}

            {/* Admin Console link is strictly hidden unless authenticated as admin */}
            {user?.role === "admin" && (
              <Link
                href="/ops-central-9824"
                className={`px-3 py-1.5 rounded-full text-[13px] font-bold tracking-[0.015em] whitespace-nowrap shrink-0 transition-all duration-200 flex items-center gap-1 ${
                  isActive("/ops-central-9824")
                    ? "bg-[#34E0A1] text-[#002B11] shadow-xs"
                    : "text-[#0D281E] hover:text-[#007A4D] hover:bg-[#EAFBF4]/80"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#00AA6C]" />
                {t("nav.admin", "Admin")}
              </Link>
            )}
          </nav>

          {/* Right: User / Messages / Sign In */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Language Switcher Pill */}
            <div className="flex items-center p-1 bg-[#F2F1EC] rounded-full border border-neutral-200/80 shrink-0 mr-1">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-white text-black shadow-xs font-extrabold"
                    : "text-neutral-600 hover:text-black"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  language === "hi"
                    ? "bg-[#00AA6C] text-black shadow-xs font-black"
                    : "text-neutral-600 hover:text-black"
                }`}
              >
                हिन्दी
              </button>
            </div>

            {loading ? (
              <div className="h-10 w-32 rounded-full bg-neutral-100 animate-pulse" />
            ) : user ? (
              <div className="flex items-center gap-2">
                {/* Chat / Messages Quick Icon */}
                <Link
                  href="/marketplace/messages"
                  title="Messages & Inquiries"
                  className={`p-2 rounded-full border transition-colors ${
                    isActive("/marketplace/messages")
                      ? "bg-[#EAFBF4] border-[#00AA6C] text-[#004F32]"
                      : "border-neutral-200 text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                </Link>

                {/* Profile Pill */}
                <Link
                  href={
                    user.role === "creator" || user.creatorProfileId
                      ? "/creator/dashboard"
                      : user.role === "business" || user.businessProfileId
                      ? "/business/dashboard"
                      : user.role === "planner"
                      ? "/planner/dashboard"
                      : "/marketplace/bookings"
                  }
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-neutral-200 hover:bg-neutral-50 transition-colors"
                >
                  <img
                    src={user.profilePhoto || "/images/avatar-default.svg"}
                    alt={user.name}
                    className="w-6 h-6 rounded-full object-cover border border-neutral-200"
                  />
                  <div className="text-left leading-tight hidden xl:block">
                    <p className="text-xs font-bold text-black max-w-[100px] truncate">
                      {user.name}
                    </p>
                    <p className="text-[9px] font-bold uppercase tracking-wider text-[#00AA6C]">
                      {user.role}
                    </p>
                  </div>
                </Link>

                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold text-neutral-700 hover:text-rose-700 hover:bg-rose-50 border border-neutral-200 transition-colors whitespace-nowrap cursor-pointer"
                  title="Log out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">{t("nav.logout", "Logout")}</span>
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-5 py-2.5 rounded-full text-sm font-bold bg-black text-white hover:bg-neutral-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shadow-xs"
              >
                {t("nav.login", "Login / Signup")}
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full text-neutral-800 hover:bg-neutral-100"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Scrolled Search Bar (collapses smoothly when not scrolled) */}
      <div
        className={`lg:hidden px-4 pb-2.5 transition-all duration-300 ease-out ${
          isScrolled
            ? "max-h-16 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none overflow-hidden pb-0"
        }`}
      >
        <form onSubmit={handleSearchSubmit} className="relative w-full">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={navQuery}
            onChange={(e) => setNavQuery(e.target.value)}
            placeholder="Search destinations, creators, trips..."
            className="w-full pl-9 pr-4 py-2 rounded-full border border-neutral-300 bg-[#F2F1EC] text-xs font-semibold text-black placeholder:text-neutral-500 outline-none focus:border-black"
          />
        </form>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-full text-sm font-bold ${
                isActive(link.href)
                  ? "bg-[#EAFBF4] text-[#004F32]"
                  : "text-neutral-800 hover:bg-neutral-100"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {user && (
            <>
              {(user.role === "creator" || user.creatorProfileId) && (
                <Link
                  href="/creator/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 rounded-full text-sm font-extrabold text-[#004F32] bg-[#EAFBF4] border border-[#00AA6C]/30"
                >
                  📸 {t("nav.creatorStudio", "Creator Studio")}
                </Link>
              )}

              {(user.role === "business" || user.businessProfileId) && (
                <Link
                  href="/business/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 rounded-full text-sm font-extrabold text-purple-900 bg-purple-50 border border-purple-200"
                >
                  🏨 {t("nav.brandDashboard", "Brand Dashboard")}
                </Link>
              )}

              <Link
                href="/marketplace/bookings"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-full text-sm font-bold text-neutral-800 hover:bg-neutral-100"
              >
                📅 {t("nav.bookings", "My Bookings")}
              </Link>

              <Link
                href="/marketplace/messages"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-full text-sm font-bold text-neutral-800 hover:bg-neutral-100"
              >
                💬 {t("nav.messages", "Messages & Inquiries")}
              </Link>

              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-full text-sm font-bold ${
                  isActive("/profile")
                    ? "bg-[#002B11] text-[#34E0A1]"
                    : "text-neutral-800 hover:bg-neutral-100"
                }`}
              >
                👤 {language === "hi" ? "मेरी प्रोफ़ाइल" : "My Profile"}
              </Link>
            </>
          )}

          {user?.role === "admin" && (
            <Link
              href="/ops-central-9824"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-full text-sm font-bold text-[#004F32] bg-[#EAFBF4]"
            >
              {t("nav.adminConsole", "Admin Console")}
            </Link>
          )}

          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between px-3 py-2.5 rounded-2xl bg-[#F2F1EC] border border-neutral-200">
            <span className="text-xs font-bold text-neutral-700 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#00AA6C]" /> {t("common.language")}
            </span>
            <div className="flex items-center p-0.5 bg-white rounded-full border border-neutral-300">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-black text-white shadow-xs font-extrabold"
                    : "text-neutral-600"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  language === "hi"
                    ? "bg-[#00AA6C] text-black shadow-xs font-black"
                    : "text-neutral-600"
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-neutral-200">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={user.profilePhoto || "/images/avatar-default.svg"}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover border border-neutral-200"
                  />
                  <div>
                    <p className="text-sm font-bold text-black">{user.name}</p>
                    <p className="text-xs text-[#00AA6C] uppercase font-bold">
                      {user.role} {user.phone ? `• ${user.phone}` : ""}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-full text-xs font-bold text-rose-700 bg-rose-50 cursor-pointer"
                >
                  {t("nav.logout", "Logout")}
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-2.5 rounded-full text-sm font-bold bg-black text-white hover:bg-neutral-800"
              >
                {t("nav.login", "Login / Signup")}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
    {/* Layout Spacer so content begins directly below fixed navigation */}
    <div className="h-[68px] w-full shrink-0" aria-hidden="true" />
  </>
  );
}
