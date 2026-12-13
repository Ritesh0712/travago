import type { Metadata } from "next";
import { getPlatformSettings } from "@/lib/platform-settings";
import { ContactFormClient } from "@/components/ContactFormClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us — Travago India Support & Grievance Desk",
  description:
    "Contact Travago India Technologies Pvt. Ltd. in Mumbai for trip booking assistance, creator escrow support, verification help, or privacy inquiries.",
};

export default async function ContactPage() {
  const settings = await getPlatformSettings();
  return <ContactFormClient settings={settings} />;
}
