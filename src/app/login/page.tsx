"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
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

  const [phone, setPhone] = useState("");
  const [loginEmailOptional, setLoginEmailOptional] = useState("");
  const [showEmailLoginAssist, setShowEmailLoginAssist] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<SignupRole>("traveller");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanDigits = phone.replace(/\D/g, "");
    if (cleanDigits.length !== 10) {
      setError(
        isHi
          ? "कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।"
          : "Please enter a valid 10-digit mobile number."
      );
      return;
    }

    setSubmitting(true);

    try {
      if (mode === "login") {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: cleanDigits,
            ...(showEmailLoginAssist && loginEmailOptional.trim()
              ? { email: loginEmailOptional.trim() }
              : {}),
            password,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(
            data.error ||
              (isHi
                ? "मोबाइल नंबर या पासवर्ड गलत है।"
                : "Invalid mobile number or password.")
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
            phone: cleanDigits,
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

  return (
    <div className="w-full max-w-[420px] mx-auto bg-white rounded-3xl border border-neutral-200/90 shadow-lg overflow-hidden text-[#0F241C]">
      {/* Compact Clean Header */}
      <div className="px-6 py-5 bg-[#002B11] text-white text-center space-y-1.5">
        <div className="flex justify-center">
          <TravagoLogo variant="light" showTagline={false} />
        </div>
        <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
          {mode === "login"
            ? t("auth.signInTitle", "Sign In to Travago India")
            : t("auth.signUpTitle", "Create Your Account")}
        </h1>
        <p className="text-[11px] sm:text-xs text-emerald-100/80">
          {mode === "login"
            ? isHi
              ? "अपने 10 अंकों के मोबाइल नंबर से लॉगिन करें"
              : "Sign in securely with your mobile number"
            : isHi
            ? "यात्री, क्रिएटर या ब्रांड अकाउंट बनाएं"
            : "Join as Traveller, Creator, or Brand"}
        </p>
      </div>

      {/* Form Body */}
      <div className="p-5 sm:p-6 space-y-4">
        {/* Compact Mode Switcher */}
        <div className="grid grid-cols-2 bg-[#F2F1EC] p-1 rounded-full border border-neutral-200/70">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
              mode === "login"
                ? "bg-[#002B11] text-[#34E0A1] shadow-xs"
                : "text-neutral-700 hover:text-black"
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
            className={`py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
              mode === "signup"
                ? "bg-[#002B11] text-[#34E0A1] shadow-xs"
                : "text-neutral-700 hover:text-black"
            }`}
          >
            {t("auth.createAccBtn", "Create Account")}
          </button>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold leading-snug">
            {error}
          </div>
        )}

        {/* 1. SIMPLE NORMAL SIGN IN */}
        {mode === "login" && (
          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1">
                {isHi ? "मोबाइल नंबर *" : "Mobile Number *"}
              </label>
              <div className="flex items-center rounded-xl border border-neutral-300 bg-[#F7F7F4] focus-within:bg-white focus-within:border-[#002B11] overflow-hidden transition-colors">
                <span className="px-3 py-2 text-xs font-bold text-[#14261F] bg-neutral-200/70 border-r border-neutral-300 shrink-0 select-none">
                  +91
                </span>
                <input
                  type="tel"
                  name="travago_login_mobile"
                  autoComplete="off"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="9876543210"
                  className="w-full px-3 py-2 text-sm font-semibold text-[#0F241C] placeholder:text-neutral-400 outline-none bg-transparent"
                />
              </div>
            </div>

            {showEmailLoginAssist && (
              <div>
                <label className="block text-xs font-bold text-[#14261F] mb-1">
                  {isHi ? "ईमेल पता (वैकल्पिक लिंक हेतु)" : "Registered Email (to link mobile)"}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    name="travago_login_email"
                    autoComplete="off"
                    value={loginEmailOptional}
                    onChange={(e) => setLoginEmailOptional(e.target.value)}
                    placeholder="name@travago.in"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1">
                {isHi ? "पासवर्ड *" : "Password *"}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="travago_login_pass"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-9 py-2 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-black cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px]">
              <button
                type="button"
                onClick={() => setShowEmailLoginAssist((v) => !v)}
                className="font-bold text-[#006B43] hover:underline cursor-pointer"
              >
                {showEmailLoginAssist
                  ? isHi ? "ईमेल छुपाएं" : "Hide email"
                  : isHi ? "ईमेल से लॉगिन करें?" : "Have email-only account?"}
              </button>
              <Link href="/join/planner" className="font-bold text-neutral-600 hover:text-black">
                Trip Planner Apply →
              </Link>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white font-extrabold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm"
            >
              {submitting
                ? isHi
                  ? "साइन इन हो रहा है..."
                  : "Signing in..."
                : `${t("auth.signInBtn", "Sign In")} →`}
            </button>
          </form>
        )}

        {/* 2. COMPACT CREATE ACCOUNT */}
        {mode === "signup" && (
          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-[#14261F]">
                  {isHi ? "अकाउंट प्रकार" : "Account Type"}
                </label>
                <Link
                  href="/join/planner"
                  className="text-[11px] font-bold text-[#006B43] hover:underline"
                >
                  Trip Planner →
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "traveller" as SignupRole, label: isHi ? "यात्री" : "Traveller", icon: Users },
                  { id: "creator" as SignupRole, label: isHi ? "क्रिएटर" : "Creator", icon: Camera },
                  { id: "business" as SignupRole, label: isHi ? "ब्रांड / होटल" : "Brand", icon: Building2 },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id)}
                    className={`py-2 px-2 rounded-xl border text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      role === item.id
                        ? "border-[#002B11] bg-[#002B11] text-[#34E0A1] shadow-xs"
                        : "border-neutral-200 bg-[#F7F7F4] text-[#14261F] hover:bg-white"
                    }`}
                  >
                    <item.icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[11px] font-extrabold whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1">
                {isHi ? "पूरा नाम / ब्रांड *" : "Full Name *"}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  name="travago_signup_name"
                  autoComplete="off"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isHi ? "जैसे: कबीर सेन" : "e.g. Kabir Sen"}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1">
                {isHi ? "मोबाइल नंबर (अनिवार्य) *" : "Mobile Number (Mandatory) *"}
              </label>
              <div className="flex items-center rounded-xl border border-neutral-300 bg-[#F7F7F4] focus-within:bg-white focus-within:border-[#002B11] overflow-hidden">
                <span className="px-3 py-2 text-xs font-bold text-[#14261F] bg-neutral-200/70 border-r border-neutral-300 shrink-0 select-none">
                  +91
                </span>
                <input
                  type="tel"
                  name="travago_signup_mobile"
                  autoComplete="off"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="9876543210"
                  className="w-full px-3 py-2 text-sm font-semibold text-[#0F241C] placeholder:text-neutral-400 outline-none bg-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1">
                {isHi ? "ईमेल पता *" : "Email Address *"}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  name="travago_signup_email"
                  autoComplete="off"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@gmail.com"
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1">
                {isHi ? "पासवर्ड चुनें *" : "Password *"}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="travago_signup_pass"
                  autoComplete="new-password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full pl-9 pr-9 py-2 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-black cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white font-extrabold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm"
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
    <div className="bg-[#FAF9F5] min-h-[calc(100vh-68px)] py-6 px-4 flex items-center justify-center text-[#0F241C]">
      <Suspense
        fallback={
          <div className="w-full max-w-[420px] mx-auto bg-white rounded-3xl p-6 border border-neutral-200 text-center space-y-2">
            <div className="w-7 h-7 border-3 border-[#00AA6C] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-bold text-neutral-500">Loading sign-in...</p>
          </div>
        }
      >
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
