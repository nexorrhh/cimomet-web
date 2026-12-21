import type { MetadataRoute } from "next";

/**
 * Prototipo: se bloquea el rastreo completo. Al aprobar el lanzamiento,
 * permitir "/" , bloquear "/admin" y declarar el sitemap.
 * Nota: robots no protege contenido privado; staging debe ir con autenticación.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
