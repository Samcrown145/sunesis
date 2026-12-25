import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/sunesis-content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brandName} — Photography & Video Production`,
    short_name: "Sunesis Media",
    description: SITE_CONFIG.heroSubtitle,
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0A",
    theme_color: "#0A0A0A",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
