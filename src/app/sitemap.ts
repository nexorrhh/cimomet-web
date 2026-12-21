import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { hasDetail, services } from "@/content/services";
import { listPublicadas } from "@/lib/novedades";

/**
 * Solo URLs públicas. Las novedades salen del panel (solo publicadas) con su
 * fecha: al publicar, el sitemap se actualiza solo y Google ve la página nueva.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const abs = (p: string) => new URL(p, site.url).toString();
  const staticRoutes = ["/", "/empresa", "/servicios", "/obras", "/calidad", "/conocimiento", "/contacto", "/trabaja-con-nosotros"];
  const serviceRoutes = services.filter(hasDetail).map((s) => `/servicios/${s.slug}`);
  const articleEntries = (await listPublicadas()).map((a) => ({
    url: abs(`/conocimiento/${a.slug}`),
    lastModified: a.updatedAt ?? a.publishedAt,
  }));
  return [...[...staticRoutes, ...serviceRoutes].map((p) => ({ url: abs(p) })), ...articleEntries];
}
