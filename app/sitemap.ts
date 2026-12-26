import { opening } from "@/lib/opening";
import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/careers`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site.url}${opening.path}`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: s.featured ? 0.9 : 0.7,
    })),
    ...["privacy-policy", "payment-policy", "refund-policy"].map((p) => ({
      url: `${site.url}/${p}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
