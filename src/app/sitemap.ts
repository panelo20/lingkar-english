import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Satu halaman, jadi sitemap hanya berisi root. Section memakai anchor,
 * bukan URL terpisah.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
