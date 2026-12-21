import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload, type Where } from "payload";
import type { Novedad } from "@/payload-types";

/**
 * Lectura de novedades desde el panel (Payload, API local en el servidor).
 * Resultado en caché con la etiqueta "novedades": al guardar en el panel se
 * invalida (src/cms/revalidate.ts) y el sitio y el sitemap se actualizan solos.
 *
 * Borradores: visibles solo en `next dev` para revisar el diseño. En producción
 * el público ve únicamente lo publicado (también lo impone el access control).
 */
export type Imagen = { src: string; alt: string; width?: number; height?: number };

export type NovedadVista = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover: Imagen | null;
  status: "borrador" | "en_revision" | "publicado" | "archivado";
  publishedAt?: string;
  updatedAt?: string;
  author?: string;
  reviewer?: string;
  services: string[];
  seoTitle?: string;
  seoDescription?: string;
  content: Novedad["contenido"] | null;
};

const isDev = process.env.NODE_ENV === "development";

type MedioDoc = { url?: string | null; alt?: string | null; width?: number | null; height?: number | null; sizes?: Record<string, { url?: string | null; width?: number | null; height?: number | null }> };

function toImagen(m: unknown, size?: "tarjeta" | "grande"): Imagen | null {
  if (!m || typeof m !== "object") return null;
  const doc = m as MedioDoc;
  const s = size ? doc.sizes?.[size] : undefined;
  const src = s?.url || doc.url;
  if (!src) return null;
  return { src, alt: doc.alt ?? "", width: (s?.width || doc.width) ?? undefined, height: (s?.height || doc.height) ?? undefined };
}

function withAlt(img: Imagen | null, fallback: string): Imagen | null {
  return img && !img.alt ? { ...img, alt: fallback } : img;
}

async function query(where: Where): Promise<NovedadVista[]> {
  "use cache";
  cacheTag("novedades");
  cacheLife("max");
  const payload = await getPayload({ config });
  const res = await payload.find({
    collection: "novedades",
    where,
    sort: "-fechaPublicacion",
    depth: 1,
    limit: 200,
    overrideAccess: true,
  });
  return res.docs.map((d) => ({
    slug: d.slug,
    title: d.titulo,
    excerpt: d.extracto ?? "",
    category: d.categoria,
    cover: withAlt(toImagen(d.portada, "grande"), d.titulo),
    status: d.estado,
    publishedAt: d.fechaPublicacion ?? undefined,
    updatedAt: d.fechaActualizacion ?? undefined,
    author: d.autor ?? undefined,
    reviewer: d.revisorTecnico ?? undefined,
    services: d.servicios ?? [],
    seoTitle: d.seo?.titulo ?? undefined,
    seoDescription: d.seo?.descripcion ?? undefined,
    content: d.contenido ?? null,
  }));
}

const visibleWhere: Where = isDev
  ? { estado: { in: ["borrador", "en_revision", "publicado"] } }
  : { estado: { equals: "publicado" } };

/** Novedades visibles en el sitio, de la más nueva a la más vieja. */
export function listNovedades(): Promise<NovedadVista[]> {
  return query(visibleWhere);
}

/** Solo publicadas (sitemap: nunca incluye borradores, ni en desarrollo). */
export function listPublicadas(): Promise<NovedadVista[]> {
  return query({ estado: { equals: "publicado" } });
}

export async function getNovedad(slug: string): Promise<NovedadVista | undefined> {
  return (await listNovedades()).find((n) => n.slug === slug);
}
