import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/member"],
    },
    sitemap: "https://oshipulse.vercel.app/sitemap.xml",
  };
}
