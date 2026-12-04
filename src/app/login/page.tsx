"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Building2,
  Camera,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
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

  // Clean high-contrast states with Mandatory 10-digit Mobile Number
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
          ? "कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें (अनिवार्य)।"
          : "Please enter a valid 10-digit Mobile Number (Mandatory)."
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
                ? "मोबाइल नंबर, ईमेल या पासवर्ड गलत है।"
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
    <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl border border-neutral-200/90 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* Left Brand / Info Column */}
      <div className="lg:col-span-5 bg-[#002B11] text-white p-7 sm:p-9 flex flex-col justify-between gap-6 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#34E0A1]/15 blur-3xl pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <TravagoLogo variant="light" showTagline={false} />

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#34E0A1]/15 border border-[#34E0A1]/40 text-[#34E0A1] text-[11px] font-extrabold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            {isHi ? "सत्यापित भारतीय ट्रैवल नेटवर्क" : "Verified India Travel Network"}
          </span>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
            {mode === "login"
              ? t("auth.signInTitle", "Sign In to Travago India")
              : t("auth.signUpTitle", "Create Your Travago Account")}
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
            {isHi
              ? "10 अंकों के मोबाइल नंबर के साथ सुरक्षित लॉगिन करें और लॉगिन के बाद Profile टैब में अपनी सभी जानकारी जोड़ें।"
              : "Quick, verified sign-in with your mandatory 10-digit mobile number. Complete all your details in your Profile tab right after signing in."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 relative z-10 text-xs">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <Users className="w-4 h-4 text-[#34E0A1] mb-1" />
            <p className="font-bold text-white">{isHi ? "यात्री" : "Travellers"}</p>
            <p className="text-[11px] text-emerald-100/75">Book Trips &amp; Creators</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <Camera className="w-4 h-4 text-[#34E0A1] mb-1" />
            <p className="font-bold text-white">{isHi ? "क्रिएटर" : "Creators"}</p>
            <p className="text-[11px] text-emerald-100/75">Earn via Paid Shoots</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
            <Building2 className="w-4 h-4 text-[#34E0A1] mb-1" />
            <p className="font-bold text-white">{isHi ? "होटल व ब्रांड" : "Brands & Hotels"}</p>
            <p className="text-[11px] text-emerald-100/75">Launch Campaigns</p>
          </div>
          <Link
            href="/join/planner"
            className="p-3 rounded-2xl bg-[#34E0A1]/15 hover:bg-[#34E0A1]/25 border border-[#34E0A1]/40 transition-colors"
          >
            <Compass className="w-4 h-4 text-[#34E0A1] mb-1" />
            <p className="font-bold text-[#34E0A1]">{isHi ? "ट्रिप प्लानर" : "Trip Planners"}</p>
            <p className="text-[11px] text-emerald-100/85">Apply &amp; Verify →</p>
          </Link>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-emerald-200/80 pt-2 border-t border-white/10 relative z-10">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#34E0A1] shrink-0" />
          <span>100% Mobile-Verified Access • Travago Pay Escrow</span>
        </div>
      </div>

      {/* Right Clean Form Column */}
      <div className="lg:col-span-7 bg-white text-[#0F241C] p-6 sm:p-9 space-y-5">
        {/* Clean Pill Mode Switcher */}
        <div className="grid grid-cols-2 bg-[#F2F1EC] p-1 rounded-full border border-neutral-200/80">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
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
            className={`py-2.5 rounded-full text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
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
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold leading-relaxed">
            {error}
          </div>
        )}

        {/* 1. SIGN IN FORM (MOBILE NUMBER MANDATORY) */}
        {mode === "login" && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1.5">
                {isHi ? "मोबाइल नंबर (अनिवार्य) *" : "Mobile Number (Mandatory) *"}
              </label>
              <div className="flex items-center rounded-xl border border-neutral-300 bg-[#F7F7F4] focus-within:bg-white focus-within:border-[#002B11] focus-within:ring-2 focus-within:ring-[#00AA6C]/20 overflow-hidden transition-all">
                <span className="px-3 py-2.5 text-xs font-bold text-[#14261F] bg-neutral-200/70 border-r border-neutral-300 whitespace-nowrap shrink-0 select-none">
                  🇮🇳 +91
                </span>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="9876543210"
                  className="w-full px-3.5 py-2.5 text-sm font-semibold text-[#0F241C] placeholder:text-neutral-400 outline-none bg-transparent"
                />
              </div>
              <p className="text-[11px] text-neutral-500 mt-1">
                {isHi
                  ? "अपने पंजीकृत 10 अंकों के मोबाइल नंबर से लॉगिन करें।"
                  : "Enter your 10-digit registered mobile number to continue."}
              </p>
            </div>

            {showEmailLoginAssist && (
              <div>
                <label className="block text-xs font-bold text-[#14261F] mb-1.5">
                  {isHi ? "ईमेल पता (यदि मोबाइल पहले से लिंक न हो)" : "Registered Email (if linking mobile)"}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    value={loginEmailOptional}
                    onChange={(e) => setLoginEmailOptional(e.target.value)}
                    placeholder="name@travago.in"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1.5">
                {isHi ? "पासवर्ड *" : "Password *"}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11] focus:ring-2 focus:ring-[#00AA6C]/20 transition-all"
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
                  ? isHi ? "ईमेल बॉक्स छुपाएं" : "Hide Email assist"
                  : isHi ? "ईमेल अकाउंट से मोबाइल लिंक करना है?" : "Email account without linked mobile?"}
              </button>
              <Link href="/join/planner" className="font-bold text-neutral-600 hover:text-black">
                Trip Planner Apply →
              </Link>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white font-extrabold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm"
            >
              {submitting
                ? isHi
                  ? "साइन इन हो रहा है..."
                  : "Signing in..."
                : `${t("auth.signInBtn", "Sign In")} →`}
            </button>
          </form>
        )}

        {/* 2. CREATE ACCOUNT FORM (MOBILE NUMBER MANDATORY) */}
        {mode === "signup" && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Selection */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-[#14261F]">
                  {isHi ? "मैं Travago से जुड़ रहा हूँ:" : "Join Travago as:"}
                </label>
                <Link
                  href="/join/planner"
                  className="text-[11px] font-bold text-[#006B43] hover:underline"
                >
                  {isHi ? "ट्रिप प्लानर बनें →" : "Trip Planner? Apply →"}
                </Link>
              </div>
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
                        ? "border-[#002B11] bg-[#002B11] text-[#34E0A1] shadow-xs"
                        : "border-neutral-200 bg-[#F7F7F4] text-[#14261F] hover:bg-white"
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
              <label className="block text-xs font-bold text-[#14261F] mb-1">
                {isHi ? "पूरा नाम / ब्रांड का नाम *" : "Full Name / Brand Name *"}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isHi ? "जैसे: कबीर सेन" : "e.g. Kabir Sen"}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11] transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-bold text-[#14261F] mb-1">
                  {isHi ? "मोबाइल नंबर (अनिवार्य) *" : "Mobile Number (Mandatory) *"}
                </label>
                <div className="flex items-center rounded-xl border border-neutral-300 bg-[#F7F7F4] focus-within:bg-white focus-within:border-[#002B11] overflow-hidden">
                  <span className="px-2.5 py-2.5 text-xs font-bold text-[#14261F] bg-neutral-200/70 border-r border-neutral-300 whitespace-nowrap shrink-0 select-none">
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="9876543210"
                    className="w-full px-3 py-2.5 text-sm font-semibold text-[#0F241C] placeholder:text-neutral-400 outline-none bg-transparent"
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
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11] transition-all"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14261F] mb-1">
                {isHi ? "पासवर्ड चुनें *" : "Choose Password *"}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isHi ? "कम से कम 6 अक्षर" : "At least 6 characters"}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-neutral-300 bg-[#F7F7F4] focus:bg-white text-sm font-medium text-[#0F241C] placeholder:text-neutral-400 outline-none focus:border-[#002B11] transition-all"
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
              className="w-full py-3 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white font-extrabold text-sm transition-all disabled:opacity-50 cursor-pointer shadow-sm"
            >
              {submitting
                ? isHi
                  ? "खाता बन रहा है..."
                  : "Creating Account..."
                : `${t("auth.createAccBtn", "Create Account")} →`}
            </button>

            <p className="text-[11px] text-neutral-500 text-center flex items-center justify-center gap-1">
              <Phone className="w-3 h-3 text-[#00AA6C]" />
              {isHi
                ? "लॉगिन के बाद Profile टैब में आप अपनी बाकी सभी जानकारी जोड़ सकते हैं।"
                : "Right after joining, open your Profile tab to add all remaining details."}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="bg-[#FAF9F5] min-h-[calc(100vh-68px)] py-8 sm:py-12 px-4 flex items-center justify-center text-[#0F241C]">
      <Suspense
        fallback={
          <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl p-8 border border-neutral-200 text-center space-y-3">
            <div className="w-8 h-8 border-4 border-[#00AA6C] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-bold text-neutral-500">Loading sign-in...</p>
          </div>
        }
      >
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
