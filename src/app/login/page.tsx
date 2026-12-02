"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Building2,
  Camera,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { TravagoLogo } from "@/components/TravagoLogo";

type SignupRole = "traveller" | "creator" | "business";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshUser } = useAuth();
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  const initialMode = searchParams.get("mode") === "signup" ? "signup" : "login";
  const explicitRedirect = searchParams.get("redirect");

  const [mode, setMode] = useState<"login" | "signup">(initialMode);

  // Simple single-step login/signup states (no OTP clutter)
  const [identifier, setIdentifier] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<SignupRole>("traveller");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (mode === "login") {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            identifier: identifier.trim(),
            password,
            isOtpLogin: false,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(
            data.error ||
              (isHi
                ? "ईमेल/मोबाइल या पासवर्ड गलत है।"
                : "Invalid email/mobile or password.")
          );
          setSubmitting(false);
          return;
        }

        await refreshUser();
        const target = explicitRedirect || data.redirectTo || "/dashboard";
        router.push(target);
        router.refresh();
      } else {
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            password,
            role,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(
            data.error ||
              (isHi ? "खाता बनाने में समस्या आई।" : "Signup failed. Please try again.")
          );
          setSubmitting(false);
          return;
        }

        await refreshUser();
        const target = explicitRedirect || data.redirectTo || "/dashboard";
        router.push(target);
        router.refresh();
      }
    } catch {
      setError(
        isHi
          ? "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।"
          : "Network error. Please try again."
      );
      setSubmitting(false);
    }
  };

  // Demo 1-Click Login
  const handleDemoLogin = async (demoIdentifier: string, targetRedirect: string) => {
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: demoIdentifier,
          password: "Password123!",
          isOtpLogin: false,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Demo login failed.");
        setSubmitting(false);
        return;
      }

      await refreshUser();
      router.push(explicitRedirect || targetRedirect);
      router.refresh();
    } catch {
      setError("Network error during demo login.");
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl border border-neutral-200/90 shadow-lg overflow-hidden text-black">
      {/* Clean Minimal Header */}
      <div className="px-6 py-7 bg-[#002B11] text-white text-center space-y-2.5">
        <div className="flex justify-center">
          <TravagoLogo variant="light" showTagline={false} />
        </div>
        <h1 className="text-xl sm:text-2xl font-black tracking-tight">
          {mode === "login"
            ? t("auth.signInTitle", "Sign In to Travago India")
            : t("auth.signUpTitle", "Create Your Travago Account")}
        </h1>
        <p className="text-xs text-white/75 max-w-xs mx-auto leading-relaxed">
          {mode === "login"
            ? isHi
              ? "अपने ईमेल या मोबाइल नंबर से तुरंत साइन इन करें।"
              : "Quick access with your email or mobile number."
            : isHi
            ? "यात्री, क्रिएटर या ब्रांड के रूप में आसानी से जुड़ें।"
            : "Join as a traveller, creator, or hospitality brand in seconds."}
        </p>
      </div>

      <div className="p-6 sm:p-7 space-y-5">
        {/* Clean Pill Mode Switcher */}
        <div className="grid grid-cols-2 bg-[#F2F1EC] p-1 rounded-full">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              mode === "login"
                ? "bg-black text-white shadow-xs"
                : "text-neutral-600 hover:text-black"
            }`}
          >
            {t("auth.signInBtn", "Sign In")}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError("");
            }}
            className={`py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              mode === "signup"
                ? "bg-black text-white shadow-xs"
                : "text-neutral-600 hover:text-black"
            }`}
          >
            {t("auth.createAccBtn", "Create Account")}
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold leading-relaxed">
            {error}
          </div>
        )}

        {/* 1. SIMPLE PASSWORD SIGN IN (NO OTP) */}
        {mode === "login" && (
          <div className="space-y-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                  {isHi ? "ईमेल या मोबाइल नंबर" : "Email or Mobile Number"}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="name@travago.in or 9876543210"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-sm font-medium outline-none focus:border-black transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                  {isHi ? "पासवर्ड" : "Password"}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-sm font-medium outline-none focus:border-black transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-full bg-[#00AA6C] hover:bg-[#00925c] text-white font-extrabold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm"
              >
                {submitting
                  ? isHi
                    ? "साइन इन हो रहा है..."
                    : "Signing in..."
                  : `${t("auth.signInBtn", "Sign In")} →`}
              </button>
            </form>

            {/* Quick 1-Click Demo Switcher */}
            <div className="pt-4 border-t border-neutral-100 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 text-center">
                {t("auth.quickDemo", "Quick 1-Click Demo Accounts")}
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    handleDemoLogin("traveller@travago.in", "/marketplace/bookings")
                  }
                  className="p-2.5 rounded-xl border border-neutral-200 bg-[#F9F9F7] hover:bg-neutral-100 text-left transition-colors cursor-pointer"
                >
                  <p className="text-xs font-extrabold text-black flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
                    {isHi ? "यात्री" : "Traveller"}
                  </p>
                  <p className="text-[10px] text-neutral-500 truncate mt-0.5">
                    Rohan Verma
                  </p>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    handleDemoLogin("kabir.drone@travago.in", "/creator/dashboard")
                  }
                  className="p-2.5 rounded-xl border border-emerald-200/80 bg-[#EAFBF4] hover:bg-emerald-100 text-left transition-colors cursor-pointer"
                >
                  <p className="text-xs font-extrabold text-[#004F32] flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                    {isHi ? "क्रिएटर" : "Creator"}
                  </p>
                  <p className="text-[10px] text-neutral-600 truncate mt-0.5">
                    Kabir Sen
                  </p>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    handleDemoLogin("brand.taj@travago.in", "/business/dashboard")
                  }
                  className="p-2.5 rounded-xl border border-purple-200/80 bg-purple-50 hover:bg-purple-100 text-left transition-colors cursor-pointer"
                >
                  <p className="text-xs font-extrabold text-purple-900 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                    {isHi ? "ब्रांड" : "Brand"}
                  </p>
                  <p className="text-[10px] text-neutral-600 truncate mt-0.5">
                    Taj Resorts
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. SIMPLE CREATE ACCOUNT FLOW */}
        {mode === "signup" && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                {isHi ? "मैं Travago से जुड़ रहा हूँ:" : "Join Travago as:"}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "traveller" as SignupRole, label: isHi ? "यात्री" : "Traveller", icon: Users },
                  { id: "creator" as SignupRole, label: isHi ? "क्रिएटर" : "Creator", icon: Camera },
                  { id: "business" as SignupRole, label: isHi ? "ब्रांड / होटल" : "Brand / Hotel", icon: Building2 },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`py-2.5 px-2 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      role === item.id
                        ? "border-black bg-black text-white shadow-xs"
                        : "border-neutral-200 bg-[#F9F9F7] text-neutral-700 hover:bg-white"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="text-[11px] font-extrabold whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                {isHi ? "पूरा नाम / ब्रांड का नाम *" : "Full Name / Brand Name *"}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isHi ? "जैसे: कबीर सेन" : "e.g. Kabir Sen"}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-sm font-medium outline-none focus:border-black transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                {isHi ? "ईमेल पता *" : "Email Address *"}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-sm font-medium outline-none focus:border-black transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                {isHi ? "मोबाइल नंबर (वैकल्पिक)" : "Mobile Number (Optional)"}
              </label>
              <div className="flex items-center rounded-xl border border-neutral-300 bg-[#F9F9F7] focus-within:bg-white focus-within:border-black overflow-hidden">
                <span className="px-3 py-2.5 text-xs font-bold text-neutral-600 bg-neutral-200/60 border-r border-neutral-300 whitespace-nowrap shrink-0 select-none">
                  🇮🇳 +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="9876543210"
                  className="w-full px-3 py-2.5 text-sm font-medium outline-none bg-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                {isHi ? "पासवर्ड चुनें *" : "Choose Password *"}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isHi ? "कम से कम 6 अक्षर" : "At least 6 characters"}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-neutral-300 bg-[#F9F9F7] focus:bg-white text-sm font-medium outline-none focus:border-black transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#00AA6C] hover:bg-[#00925c] text-white font-extrabold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm"
            >
              {submitting
                ? isHi
                  ? "खाता बन रहा है..."
                  : "Creating Account..."
                : `${t("auth.createAccBtn", "Create Account")} →`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="bg-[#FAF9F5] min-h-[calc(100vh-68px)] py-10 px-4 flex items-center justify-center">
      <Suspense
        fallback={
          <div className="w-full max-w-md mx-auto bg-white rounded-3xl p-8 border border-neutral-200 text-center space-y-3">
            <div className="w-8 h-8 border-3 border-black border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-bold text-neutral-500">Loading sign-in...</p>
          </div>
        }
      >
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
