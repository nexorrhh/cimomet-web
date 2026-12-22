/**
 * Galería de obras migrada del sitio actual (215 fotos, ver scripts en docs/).
 * Las fotos se agrupan en "obras" por título normalizado. Es una agrupación
 * CANDIDATA: falta verificar identidad real de cada proyecto (etapas, órdenes).
 * Derechos de publicación de cada foto: pendientes de confirmar con Cimomet.
 */
import raw from "./data/gallery.json";
import { asset } from "@/lib/asset";

export type CategorySlug =
  | "montaje"
  | "calderia-equipos-especiales-tanques"
  | "construcciones-metalmecanicas"
  | "petroleo-gas-mineria";

export const categories: { slug: CategorySlug; label: string }[] = [
  { slug: "montaje", label: "Montaje" },
  { slug: "calderia-equipos-especiales-tanques", label: "Calderería y tanques" },
  { slug: "construcciones-metalmecanicas", label: "Metalmecánica" },
  { slug: "petroleo-gas-mineria", label: "Petróleo, gas y minería" },
];

const sourceCategory: Record<string, CategorySlug> = {
  "area-de-montaje": "montaje",
  "caldera-equipos-especiales-tanques-api": "calderia-equipos-especiales-tanques",
  "construcciones-metalmecnicas": "construcciones-metalmecanicas",
  "petrleo-gas-minera": "petroleo-gas-mineria",
};

export type Photo = {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  category: CategorySlug;
};

function cleanTitle(t: string): string {
  return t
    .replace(/_/g, " ")
    .replace(/[-\s]\d+$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function keyOf(t: string): string {
  return cleanTitle(t)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

export const photos: Photo[] = raw.map((p) => ({
  id: p.id,
  src: asset(p.src),
  width: p.width,
  height: p.height,
  title: cleanTitle(p.title),
  category: sourceCategory[p.category],
}));

export type Project = {
  key: string;
  title: string;
  categories: CategorySlug[];
  photos: Photo[];
};

export const projects: Project[] = (() => {
  const map = new Map<string, Project>();
  for (const p of photos) {
    const k = keyOf(p.title);
    const existing = map.get(k);
    if (existing) {
      existing.photos.push(p);
      if (!existing.categories.includes(p.category)) existing.categories.push(p.category);
    } else {
      map.set(k, { key: k, title: p.title, categories: [p.category], photos: [p] });
    }
  }
  return [...map.values()];
})();

export function getPhoto(id: string): Photo {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error(`Foto inexistente: ${id}`);
  return p;
}

export function projectKeyOf(photoId: string): string {
  return projects.find((pr) => pr.photos.some((p) => p.id === photoId))?.key ?? "";
}

export function photosByCategory(cat: CategorySlug, limit: number): Photo[] {
  // Una foto por obra para no repetir el mismo proyecto.
  return projects
    .filter((pr) => pr.categories.includes(cat))
    .map((pr) => pr.photos.find((p) => p.category === cat) ?? pr.photos[0])
    .filter((p) => p.width >= p.height)
    .slice(0, limit);
}

/** Obras destacadas en portada (selección provisoria, a aprobar). */
export const featured: { photoId: string; title: string; scope: string }[] = [
  {
    photoId: "diseo-ingenieria-construccion-y-montaje-nuevo-puerto-agd-2500ton-2",
    title: "Nuevo puerto AGD · Timbúes",
    scope: "Ingeniería, construcción y montaje",
  },
  {
    photoId: "ingenieria-construccion-y-montaje-ampliacin-puerto-renova",
    title: "Ampliación puerto Renova",
    scope: "Ingeniería, construcción y montaje",
  },
  {
    photoId: "ingenieria-y-construccion-cintas-transportadoras-plta-siderar-ternium--1",
    title: "Cintas transportadoras Siderar-Ternium",
    scope: "Ingeniería y construcción",
  },
  {
    photoId: "ingenieria-construccion-y-montaje-3-tanques-hexano-planta-renova-timbu",
    title: "Tanques de hexano · Renova Timbúes",
    scope: "Ingeniería, construcción y montaje",
  },
  {
    photoId: "celdas-columnares-minera-alumbrera-plta-catamarca-3",
    title: "Celdas columnares · Minera Alumbrera",
    scope: "Equipos para minería",
  },
  {
    photoId: "ingenieria-y-construccion-nave-barrick-gold-san-juan-1-scaled",
    title: "Nave industrial · Barrick Gold San Juan",
    scope: "Ingeniería y construcción",
  },
  {
    photoId: "construccion-de-ductos-termoelectrica-ensenada-3-scaled",
    title: "Ductos · Termoeléctrica Ensenada",
    scope: "Calderería pesada",
  },
];

/** Fotos institucionales usadas en distintas secciones. */
export const sitePhotos = {
  hero: "ingenieria-construccin-y-montaje-nuevo-puerto-agd-3",
  aerial: "diseo-ingenieria-construccion-y-montaje-nuevo-puerto-agd-2500ton-2",
  welder: "trabajos-de-nuestros-soldadores-en-campo-scaled",
  lift: "ingenieria-construccion-y-montaje-ampliacin-puerto-renova",
  tanks: "ingenieria-construccion-y-montaje-3-tanques-hexano-planta-renova-timbu",
  structures: "ingenieria-y-construccion-cintas-transportadoras-plta-siderar-ternium--1",
  mining: "celdas-columnares-minera-alumbrera-plta-catamarca-3",
  plant: "ingenieria-construccion-y-montaje-nave-de-rollos-arcelor-mitall-2",
  esso: "planta-esso-campana-tks-cliente-tagsa-2",
  engineering: "ingenieria-y-construccion-nave-barrick-gold-san-juan-1-scaled",
  workshop: "construccin-galerias-de-embarque-portuarias-scaled",
  production: "construccion-y-pre-montaje-en-planta-del-primer-molino-de-molienda-fab",
  qualityTanks: "ingenieria-construccion-y-montaje-plta-adecoagro",
} as const;
