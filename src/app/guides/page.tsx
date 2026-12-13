import type { Metadata } from "next";
import { GuidesHubClient } from "@/components/GuidesHubClient";

export const metadata: Metadata = {
  title: "India Travel Guides & Field Notes — Travago India",
  description:
    "Original travel guides for Kedarnath Yatra, Spiti Valley road trips, Meghalaya waterfalls, Ladakh permits, packing checklists, and hiring travel creators in India.",
};

export default function GuidesPage() {
  return <GuidesHubClient />;
}
