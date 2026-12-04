"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { ProfileEditor } from "@/components/ProfileEditor";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="h-80 rounded-3xl bg-neutral-100 border border-neutral-200 animate-pulse" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] bg-[#FAF9F5] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-3xl border border-neutral-200 p-8 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#EAFBF4] text-[#006B43] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#07241A]">
            {isHi ? "प्रोफ़ाइल देखने के लिए लॉगिन करें" : "Sign In to Manage Your Profile"}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600">
            Login with your 10-digit mobile number to fill and manage all your account details.
          </p>
          <Link
            href="/login?redirect=/profile"
            className="inline-block w-full py-3 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white text-sm font-extrabold"
          >
            Login / Sign Up →
          </Link>
        </div>
      </div>
    );
  }

  const backHref =
    user.role === "creator" || user.creatorProfileId
      ? "/creator/dashboard"
      : user.role === "business" || user.businessProfileId
      ? "/business/dashboard"
      : user.role === "planner"
      ? "/planner/dashboard"
      : "/dashboard";

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#006B43]">
              {isHi ? "अकाउंट और व्यक्तिगत सेटिंग्स" : "Account & Personal Directory"}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#07241A]">
              {isHi ? `नमस्ते, ${user.name}` : `Profile — ${user.name}`}
            </h1>
          </div>
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-neutral-300 hover:border-black text-xs sm:text-sm font-bold text-[#14261F]"
          >
            <ArrowLeft className="w-4 h-4" />
            {isHi ? "डैशबोर्ड पर वापस" : "Back to Dashboard"}
          </Link>
        </div>

        <ProfileEditor />
      </div>
    </div>
  );
}
