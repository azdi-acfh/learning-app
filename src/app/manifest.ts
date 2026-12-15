import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LingoPath — Personal English Learning",
    short_name: "LingoPath",
    description:
      "Pendamping belajar bahasa Inggris personal berbasis kurikulum terstruktur Pre-A1 hingga C2 lengkap dengan Studio Harian dan Simulasi TOEFL ITP & iBT.",
    start_url: "/dashboard",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f8f7f4",
    theme_color: "#0f172a",
    lang: "id",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
