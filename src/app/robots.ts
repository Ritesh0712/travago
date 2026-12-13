import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ||
    "https://travago-tau.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/about",
          "/contact",
          "/privacy-policy",
          "/terms",
          "/affiliate-disclosure",
          "/guides",
          "/shop",
          "/login",
          "/creators",
          "/campaigns",
          "/trips",
        ],
        disallow: [
          "/admin",
          "/ops-central-9824",
          "/secure-portal",
          "/api/",
          "/dashboard",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
