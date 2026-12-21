import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Dos layouts raíz (sitio y panel): la 404 global se define en app/global-not-found.tsx.
    globalNotFound: true,
  },
  images: {
    // AVIF primero (más liviano), WebP como respaldo.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
    // Las fotos no cambian: caché larga del optimizador (31 días).
    minimumCacheTTL: 2678400,
    // Solo se optimizan imágenes propias: galería, calidad y fotos subidas al panel.
    localPatterns: [{ pathname: "/obras/**" }, { pathname: "/calidad/**" }, { pathname: "/api/medios/file/**" }],
  },
  // Redirecciones permanentes 1:1 (ver matriz en docs/descubrimiento.md).
  async redirects() {
    return [{ source: "/servicios/aseguramiento-de-calidad", destination: "/calidad", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
