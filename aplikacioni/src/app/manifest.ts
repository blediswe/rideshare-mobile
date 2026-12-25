import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "RideShare AAB",
    short_name: "RideShare",
    description: "Udhëtimet drejt AAB-së me listë për lexim offline.",
    lang: "sq",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f3f6f3",
    theme_color: "#17382a",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
