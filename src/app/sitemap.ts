import type { MetadataRoute } from "next";
import { CHAPTERS } from "@/data/chapters";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://adviento-con-lucas.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "daily", priority: 1 },
    ...CHAPTERS.map((chapter) => ({
      url: `${SITE}/dia/${chapter.day}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
