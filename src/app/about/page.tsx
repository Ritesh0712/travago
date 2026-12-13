import type { Metadata } from "next";
import { getPlatformSettings } from "@/lib/platform-settings";
import { AboutPageClient } from "@/components/AboutPageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us — Travago India Travel Creator Marketplace & Tours",
  description:
    "Learn about Travago India Technologies Pvt. Ltd., our mission across 36 Indian states & UTs, creator escrow standards, and verified multi-day travel planning.",
};

export default async function AboutPage() {
  const settings = await getPlatformSettings();
  return <AboutPageClient settings={settings} />;
}
