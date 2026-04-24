import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/metadata";
import { services } from "@/lib/services";

const staticRoutes = [
  "",
  "/servicos",
  "/quem-somos",
  "/contato",
  "/abrangencia",
  "/trabalhe-conosco",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: now,
      changeFrequency: (route === "" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: route === "" ? 1 : 0.8,
    })),
    ...services.map((service) => ({
      url: `${siteUrl}/servicos/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
