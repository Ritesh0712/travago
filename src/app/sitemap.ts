import type { MetadataRoute } from "next";
import { ORIGINAL_TRAVEL_GUIDES } from "@/lib/travel-guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ||
    "https://travago-tau.vercel.app";

  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/affiliate-disclosure",
    "/guides",
    "/trips",
    "/creators",
    "/campaigns",
    "/shop",
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/guides" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/guides" ? 0.9 : 0.7,
  }));

  const guideEntries: MetadataRoute.Sitemap = ORIGINAL_TRAVEL_GUIDES.map(
    (guide) => ({
      url: `${baseUrl}/guides/${guide.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    })
  );

  return [...staticEntries, ...guideEntries];
}
