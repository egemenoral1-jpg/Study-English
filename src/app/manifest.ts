import type { MetadataRoute } from "next";

// Statik dışa aktarımda manifest derleme anında bir kez üretilir
export const dynamic = "force-static";

const base = process.env.BASE_PATH ?? "";

/** Telefona / masaüstüne "uygulama olarak yükle" için web app manifest. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Study English · A2 → B1",
    short_name: "Study English",
    description: "Kişisel İngilizce çalışma alanı: kelime, gramer, kalıplar, okuma, yazma ve defter.",
    lang: "tr",
    start_url: `${base}/`,
    scope: `${base}/`,
    display: "standalone",
    background_color: "#fafaf9",
    theme_color: "#207a70",
    icons: [
      { src: `${base}/icons/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${base}/icons/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${base}/icons/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
