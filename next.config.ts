import type { NextConfig } from "next";

/**
 * Uygulama tamamen statik olarak dışa aktarılır (`next build` → `out/` klasörü).
 * Sunucu gerekmez: tüm veriler tarayıcıdaki IndexedDB'de tutulur.
 *
 * GitHub Pages'te site bir alt klasörde yayınlanır (…github.io/Study-English/).
 * Deploy iş akışı BASE_PATH=/Study-English verir; yerelde boş kalır, site kökte çalışır.
 */
const basePath = process.env.BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath ?? "" },
};

export default nextConfig;
