import type { MetadataRoute } from "next";
import { description, siteName } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "Mohit Anand",
    description,
    start_url: "/",
    display: "standalone",
    background_color: "#f3eee4",
    theme_color: "#0e0d0b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
