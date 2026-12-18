import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: profile.siteUrl,
      lastModified: new Date(),
    },
    {
      url: `${profile.siteUrl}/projects`,
      lastModified: new Date(),
    },
    {
      url: `${profile.siteUrl}/certifications`,
      lastModified: new Date(),
    },
    {
      url: `${profile.siteUrl}/experience`,
      lastModified: new Date(),
    },
    {
      url: `${profile.siteUrl}/about`,
      lastModified: new Date(),
    },
    {
      url: `${profile.siteUrl}/resume`,
      lastModified: new Date(),
    },
  ];
}
