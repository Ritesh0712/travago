import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/shop", "/login", "/creators", "/campaigns", "/trips"],
        disallow: [
          "/admin",
          "/ops-central-9824",
          "/secure-portal",
          "/api/",
          "/dashboard",
        ],
      },
    ],
  };
}
