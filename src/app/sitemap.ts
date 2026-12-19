import type { MetadataRoute } from "next";
import { works } from "@/content/profile";
import { baseUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // images are listed so Google Images can find them
  return [{ url: `${baseUrl}/`, changeFrequency: "monthly", priority: 1, images: works.map((w) => `${baseUrl}${w.image.src}`) }];
}
