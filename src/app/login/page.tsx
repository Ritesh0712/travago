"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Camera,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { TravagoLogo } from "@/components/TravagoLogo";

type LoginMethod = "phone_otp" | "password";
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
  const [loginMethod, setLoginMethod] = useState<LoginMethod>("phone_otp");

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<SignupRole>("traveller");

  // OTP flow states
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpTimer, setOtpTimer] = useState(30);

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Send OTP handler
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = phone.replace(/\D/g, "").slice(-10);
    if (!clean || clean.length !== 10) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError("");
    setOtpSent(true);
    setOtp("123456"); // Pre-fill demo OTP for easiest 1-click test
  };

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (mode === "login") {
        let payload: any = {};
        if (loginMethod === "phone_otp") {
          const clean = phone.replace(/\D/g, "").slice(-10);
          payload = {
            identifier: clean,
            otp: otp || "123456",
            isOtpLogin: true,
          };
        } else {
          payload = {
            identifier: phone || email,
            password,
            isOtpLogin: false,
          };
        }

        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Authentication failed.");
          setSubmitting(false);
          return;
        }

        await refreshUser();
        const target = explicitRedirect || data.redirectTo || "/dashboard";
        router.push(target);
        router.refresh();
      } else {
        // Sign up
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            phone,
            password,
            role,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Signup failed.");
          setSubmitting(false);
          return;
        }

        await refreshUser();
        const target = explicitRedirect || data.redirectTo || "/dashboard";
        router.push(target);
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  // Demo 1-Click Login
  const handleDemoLogin = async (identifier: string, targetRedirect: string) => {
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier,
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
    <div className="w-full max-w-lg mx-auto bg-white rounded-3xl border border-neutral-200 shadow-xl overflow-hidden text-black">
      {/* Top Header Card */}
      <div className="p-6 sm:p-8 bg-[#002B11] text-white text-center space-y-3">
        <div className="flex justify-center">
          <TravagoLogo variant="light" showTagline={false} />
        </div>
        <h1 className="text-xl sm:text-2xl font-black tracking-tight">
          {mode === "login"
            ? t("auth.signInTitle", "Sign In to Travago India")
            : t("auth.signUpTitle", "Create Your Travago Account")}
        </h1>
        <p className="text-xs sm:text-sm text-white/80 max-w-sm mx-auto">
          {mode === "login"
            ? (isHi
                ? "अपनी बुकिंग, अभियान और स्टूडियो देखने के लिए मोबाइल या ईमेल से लॉगिन करें।"
                : "Log in via mobile number or email to access your bookings, campaigns & studio.")
            : (isHi
                ? "यात्री, क्रिएटर या ब्रांड के रूप में भारत के प्रमुख ट्रैवल मार्केटप्लेस से जुड़ें।"
                : "Join India's premier travel marketplace as a traveller, creator, or brand.")}
        </p>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {/* Sign In / Sign Up Mode Switcher */}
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
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold leading-relaxed">
            {error}
          </div>
        )}

        {/* 1. SIGN IN FLOW */}
        {mode === "login" && (
          <div className="space-y-5">
            {/* Login Method Sub-Tabs: Mobile OTP vs Password */}
            <div className="flex items-center justify-center gap-2 p-1 bg-neutral-100 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setLoginMethod("phone_otp");
                  setError("");
                }}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  loginMethod === "phone_otp"
                    ? "bg-white text-black shadow-xs"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 text-[#00AA6C]" />
                {isHi ? "मोबाइल OTP (तत्काल)" : "Mobile OTP (Instant)"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoginMethod("password");
                  setError("");
                }}
                className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  loginMethod === "password"
                    ? "bg-white text-black shadow-xs"
                    : "text-neutral-500 hover:text-black"
                }`}
              >
                <Lock className="w-3.5 h-3.5 text-neutral-500" />
                {isHi ? "पासवर्ड लॉगिन" : "Password Login"}
              </button>
            </div>

            {/* A. Mobile OTP Form */}
            {loginMethod === "phone_otp" && (
              <form onSubmit={otpSent ? handleSubmit : handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {isHi ? "मोबाइल नंबर (भारत)" : "Mobile Number (India)"}
                  </label>
                  <div className="flex items-center rounded-2xl border border-neutral-300 bg-[#F2F1EC] focus-within:bg-white focus-within:border-black overflow-hidden transition-all">
                    <span className="px-3.5 py-2.5 text-xs font-extrabold text-neutral-600 bg-neutral-200/60 border-r border-neutral-300 select-none">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, ""));
                        setOtpSent(false);
                      }}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3 py-2.5 text-xs sm:text-sm font-semibold outline-none bg-transparent"
                    />
                  </div>
                </div>

                {otpSent && (
                  <div className="space-y-2 animate-in fade-in duration-200">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-neutral-700">
                        Enter 6-Digit OTP
                      </label>
                      <span className="text-[11px] text-[#00AA6C] font-bold">
                        Demo OTP: 123456
                      </span>
                    </div>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="123456"
                      className="w-full px-4 py-2.5 rounded-2xl border border-neutral-300 text-center tracking-widest text-base font-black outline-none focus:border-black"
                    />
                    <p className="text-[11px] text-neutral-500 text-center">
                      Auto-filled demo OTP for one-click instant access.
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-black hover:bg-neutral-800 text-white font-black text-xs sm:text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm hover:scale-[1.01]"
                >
                  {submitting
                    ? (isHi ? "सत्यापित हो रहा है..." : "Verifying...")
                    : otpSent
                    ? (isHi ? "OTP सत्यापित करें व साइन इन करें →" : "Verify & Sign In →")
                    : (isHi ? "तत्काल लॉगिन OTP भेजें →" : "Send Instant Login OTP →")}
                </button>
              </form>
            )}

            {/* B. Password Form */}
            {loginMethod === "password" && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {isHi ? "मोबाइल नंबर या ईमेल" : "Mobile Number or Email"}
                  </label>
                  <input
                    type="text"
                    required
                    value={phone || email}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d+$/.test(val)) {
                        setPhone(val);
                        setEmail("");
                      } else {
                        setEmail(val);
                        setPhone(val);
                      }
                    }}
                    placeholder="9876543210 or name@travago.in"
                    className="w-full px-3.5 py-2.5 rounded-2xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">
                    {isHi ? "पासवर्ड" : "Password"}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-3.5 pr-10 py-2.5 rounded-2xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-black hover:bg-neutral-800 text-white font-black text-xs sm:text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm hover:scale-[1.01]"
                >
                  {submitting ? (isHi ? "साइन इन हो रहा है..." : "Signing in...") : `${t("auth.signInBtn", "Sign In")} →`}
                </button>
              </form>
            )}

            {/* Quick 1-Click Role Login Shortcuts (Demo Buttons for Instant Testing) */}
            <div className="pt-2 border-t border-neutral-100 space-y-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-400 block text-center">
                {t("auth.quickDemo", "One-Click Role Switcher & Demo Logins")}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    handleDemoLogin("kabir.drone@travago.in", "/creator/dashboard")
                  }
                  className="p-2.5 rounded-xl border border-emerald-200 bg-[#EAFBF4] hover:bg-emerald-100 text-left transition-colors cursor-pointer group"
                >
                  <p className="text-xs font-black text-[#004F32] flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5 text-[#00AA6C]" />
                    Creator
                  </p>
                  <p className="text-[10px] text-neutral-600 truncate mt-0.5">
                    Kabir Sen (Studio)
                  </p>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    handleDemoLogin("brand.taj@travago.in", "/business/dashboard")
                  }
                  className="p-2.5 rounded-xl border border-purple-200 bg-purple-50 hover:bg-purple-100 text-left transition-colors cursor-pointer group"
                >
                  <p className="text-xs font-black text-purple-900 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-purple-600" />
                    Brand / Hotel
                  </p>
                  <p className="text-[10px] text-neutral-600 truncate mt-0.5">
                    Taj Resorts
                  </p>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    handleDemoLogin("traveller@travago.in", "/marketplace/bookings")
                  }
                  className="p-2.5 rounded-xl border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 text-left transition-colors cursor-pointer group"
                >
                  <p className="text-xs font-black text-black flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-black" />
                    Traveller
                  </p>
                  <p className="text-[10px] text-neutral-600 truncate mt-0.5">
                    Rohan Verma
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. CREATE ACCOUNT FLOW */}
        {mode === "signup" && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1.5">
                {isHi ? "मैं Travago से इस रूप में जुड़ रहा हूँ:" : "I am joining Travago as:"}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "traveller" as SignupRole, label: isHi ? "यात्री" : "Traveller", icon: Users },
                  { id: "creator" as SignupRole, label: isHi ? "ट्रैवल क्रिएटर" : "Travel Creator", icon: Camera },
                  { id: "business" as SignupRole, label: isHi ? "ब्रांड / होटल" : "Brand / Hotel", icon: Building2 },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      role === item.id
                        ? "border-black bg-black text-white shadow-xs"
                        : "border-neutral-200 bg-[#F2F1EC] text-neutral-700 hover:bg-white"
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
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Kabir Sen / Taj Resorts"
                className="w-full px-3.5 py-2.5 rounded-2xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {isHi ? "मोबाइल नंबर (10 अंक)" : "Mobile Number (10 digits)"}
                </label>
                <div className="flex items-center rounded-2xl border border-neutral-300 bg-[#F2F1EC] focus-within:bg-white focus-within:border-black overflow-hidden">
                  <span className="px-2.5 py-2.5 text-xs font-bold text-neutral-500 bg-neutral-200/50 border-r border-neutral-300 select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="9876543210"
                    className="w-full px-2.5 py-2.5 text-xs font-semibold outline-none bg-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {isHi ? "ईमेल पता" : "Email Address"}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                {isHi ? "पासवर्ड चुनें *" : "Choose Password *"}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isHi ? "कम से कम 6 अक्षर" : "At least 6 characters"}
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-2xl border border-neutral-300 bg-[#F2F1EC] focus:bg-white text-xs sm:text-sm font-semibold outline-none focus:border-black transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-black hover:bg-neutral-800 text-white font-black text-xs sm:text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm hover:scale-[1.01]"
            >
              {submitting ? (isHi ? "खाता बन रहा है..." : "Creating Account...") : `${t("auth.createAccBtn", "Create Account")} →`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="bg-[#FAF9F5] min-h-[calc(100vh-68px)] py-8 sm:py-12 px-4 flex items-center justify-center">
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
