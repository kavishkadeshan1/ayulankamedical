import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { locations } from "@/content/locations";
import { treatments } from "@/content/treatments";
import { programmes } from "@/content/programmes";
import { doctors } from "@/content/doctors";
import { legalDocuments } from "@/content/legal";
import { services } from "@/content/service-directory";

const lastModified = new Date("2026-12-09");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/treatments", priority: 0.9, changeFrequency: "monthly" },
    { path: "/programmes", priority: 0.9, changeFrequency: "monthly" },
    { path: "/locations", priority: 0.9, changeFrequency: "monthly" },
    { path: "/appointments", priority: 0.95, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
    { path: "/your-first-visit", priority: 0.7, changeFrequency: "yearly" },
    { path: "/travel", priority: 0.7, changeFrequency: "monthly" },
    { path: "/guides", priority: 0.6, changeFrequency: "monthly" },
    { path: "/doctors", priority: 0.8, changeFrequency: "yearly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/about/facilities", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about/gallery", priority: 0.6, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/legal", priority: 0.2, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route.path, site.url).toString(),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...services.map((service) => ({
      url: new URL(`/services/${service.slug}`, site.url).toString(),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...treatments.map((treatment) => ({
      url: new URL(`/treatments/${treatment.slug}`, site.url).toString(),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...programmes.map((programme) => ({
      url: new URL(`/programmes/${programme.slug}`, site.url).toString(),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...locations.map((location) => ({
      url: new URL(`/locations/${location.slug}`, site.url).toString(),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...doctors.map((doctor) => ({
      url: new URL(`/doctors/${doctor.slug}`, site.url).toString(),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...legalDocuments.map((document) => ({
      url: new URL(`/legal/${document.slug}`, site.url).toString(),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
