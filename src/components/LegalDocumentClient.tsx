"use client";

import React from "react";
import Link from "next/link";
import { LegalPageShell } from "@/components/LegalPageShell";
import { useLanguage } from "@/context/LanguageContext";

export interface LegalSection {
  title: string;
  titleHi: string;
  paragraphs: string[];
  paragraphsHi: string[];
  bullets?: string[];
  bulletsHi?: string[];
}

interface LegalDocumentClientProps {
  badge: string;
  badgeHi: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  highlightNote: string;
  highlightNoteHi: string;
  sections: LegalSection[];
  supportEmail: string;
  companyName: string;
  headquarters: string;
}

export function LegalDocumentClient({
  badge,
  badgeHi,
  title,
  titleHi,
  subtitle,
  subtitleHi,
  highlightNote,
  highlightNoteHi,
  sections,
  supportEmail,
  companyName,
  headquarters,
}: LegalDocumentClientProps) {
  const { language } = useLanguage();
  const isHi = language === "hi";

  return (
    <LegalPageShell
      badge={badge}
      badgeHi={badgeHi}
      title={title}
      titleHi={titleHi}
      subtitle={subtitle}
      subtitleHi={subtitleHi}
    >
      <div className="space-y-8">
        <div className="bg-[#EAFBF4] border border-[#00AA6C]/30 rounded-2xl p-5 text-xs sm:text-sm text-[#07241A] leading-relaxed font-medium">
          {isHi ? highlightNoteHi : highlightNote}
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <article
              key={section.title}
              className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-7 space-y-3 shadow-2xs"
            >
              <h2 className="text-lg sm:text-xl font-extrabold text-[#07241A]">
                {isHi ? section.titleHi : section.title}
              </h2>
              <div className="space-y-2.5 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                {(isHi ? section.paragraphsHi : section.paragraphs).map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-700 pt-1">
                  {(isHi && section.bulletsHi ? section.bulletsHi : section.bullets).map(
                    (b, idx) => (
                      <li key={idx}>{b}</li>
                    )
                  )}
                </ul>
              )}
            </article>
          ))}
        </div>

        <div className="bg-[#F9F9F7] rounded-3xl border border-neutral-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 text-xs text-neutral-600">
            <p className="font-extrabold text-neutral-900">{companyName}</p>
            <p>{headquarters}</p>
            <p>
              {isHi ? "सहायता व कानूनी संपर्क:" : "Support & Legal Desk:"}{" "}
              <a
                href={`mailto:${supportEmail}`}
                className="text-[#006B43] font-bold hover:underline"
              >
                {supportEmail}
              </a>
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#002B11] text-[#34E0A1] text-xs font-extrabold hover:bg-black transition-colors shrink-0"
          >
            {isHi ? "संपर्क पृष्ठ खोलें" : "Open Contact Desk"} →
          </Link>
        </div>
      </div>
    </LegalPageShell>
  );
}
