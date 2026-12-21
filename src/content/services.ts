/**
 * Áreas de servicio tal como figuran en la portada actual (01–05).
 * Textos del sitio público como línea base ("manipuls" → "manipuladores").
 *
 * Problemas conocidos (ver docs/descubrimiento.md):
 * - Calderería y Construcciones Metalmecánicas comparten casi el mismo detalle.
 * - Petróleo/Gas/Minería no tiene descripción: se muestra como industria con
 *   enlace a su galería, sin página de detalle.
 * - Aseguramiento de Calidad pasará a ser transversal (/calidad).
 */
import { sitePhotos, type CategorySlug } from "./gallery";

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string | null;
  body: string[];
  bullets: string[];
  image: string;
  galleryCategory: CategorySlug | null;
  /** Destino propio (la capacidad vive en otra sección del sitio). */
  href?: string;
  verified: boolean;
  note?: string;
};

export const services: Service[] = [
  {
    slug: "montaje",
    number: "01",
    title: "Área de Montaje",
    shortTitle: "Montaje",
    summary: "Montaje integral llave en mano para todas nuestras construcciones.",
    body: [
      "Ofrecemos un servicio de montaje integral llave en mano para todas nuestras construcciones.",
      "Con equipos de izaje, plataformas móviles, manipuladores de gran capacidad y de última generación, más toda la experiencia de nuestros ingenieros, capataces y operarios calificados.",
    ],
    bullets: [],
    image: sitePhotos.lift,
    galleryCategory: "montaje",
    verified: false,
    note: "Confirmar con producción el equipamiento y capacidades de izaje.",
  },
  {
    slug: "aseguramiento-de-calidad",
    number: "02",
    title: "Aseguramiento de Calidad",
    shortTitle: "Calidad",
    summary: "Control en cada etapa, de la materia prima al despacho.",
    body: [
      "Nos hemos destacado por buscar permanentemente la excelencia, por la mejora continua de nuestros sistemas de procesos de gestión y por orientar consistentemente las acciones hacia la satisfacción de nuestros clientes.",
      "Contamos con manual de garantía de calidad mandatario para todos los sectores de la empresa. Asegurando de esta manera que el producto final cumpla con las especificaciones y normas exigidas por nuestros clientes.",
      "Nuestro departamento de calidad cuenta con el equipamiento necesario para desarrollar distintos tipos de ensayos, ya sean no destructivos o de metrología.",
    ],
    bullets: [],
    image: sitePhotos.qualityTanks,
    galleryCategory: null,
    href: "/calidad",
    verified: false,
    note: "Se trasladará a /calidad como capacidad transversal.",
  },
  {
    slug: "calderia-equipos-especiales-tanques",
    number: "03",
    title: "Calderería | Equipos especiales | Tanques API",
    shortTitle: "Calderería y tanques",
    summary: "Equipos especiales, tanques y ductos de gran porte.",
    body: [],
    bullets: [
      "Diseño y desarrollo de construcciones metálicas pesadas abulonadas y/o soldadas.",
      "Vigas electrosoldadas por arco sumergido.",
      "Diseño y desarrollo de galerías de embarque y/o de transferencias portuarias para almacenaje o carga en puertos.",
      "Diseño y desarrollo de puentes, pipe racks, torres de proceso, bielas, plataformas. Naves industriales o depósitos.",
      "Racks de almacenaje para la industria automotriz.",
    ],
    image: sitePhotos.tanks,
    galleryCategory: "calderia-equipos-especiales-tanques",
    verified: false,
    note: "Texto casi idéntico a Construcciones Metalmecánicas: redactar contenido propio. No afirmar certificación API sin respaldo.",
  },
  {
    slug: "construcciones-metalmecanicas",
    number: "04",
    title: "Construcciones Metalmecánicas",
    shortTitle: "Metalmecánica",
    summary: "Estructuras metálicas pesadas, abulonadas o soldadas.",
    body: [],
    bullets: [
      "Diseño y desarrollo de construcciones metálicas pesadas abulonadas y/o soldadas.",
      "Vigas electrosoldadas por arco sumergido.",
      "Diseño y desarrollo de galerías de embarque y/o de transferencias portuarias para almacenaje o carga en puertos.",
      "Diseño y desarrollo de puentes, pipe racks, torres de proceso, bielas, plataformas.",
      "Naves industriales o depósitos.",
      "Racks de almacenaje para la industria automotriz.",
    ],
    image: sitePhotos.structures,
    galleryCategory: "construcciones-metalmecanicas",
    verified: false,
  },
  {
    slug: "petroleo-gas-mineria",
    number: "05",
    title: "Petróleo Gas Minería",
    shortTitle: "Petróleo, gas y minería",
    summary: null,
    body: [],
    bullets: [],
    image: sitePhotos.mining,
    galleryCategory: "petroleo-gas-mineria",
    verified: false,
    note: "Sin descripción en el sitio actual. Tratar como industria (/industrias).",
  },
];

/** Un servicio tiene página propia solo si tiene contenido real. */
export function hasDetail(s: Service): boolean {
  return !s.href && (s.body.length > 0 || s.bullets.length > 0);
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** Destino de la tarjeta: detalle si existe, si no la galería filtrada. */
export function serviceHref(s: Service): string {
  if (s.href) return s.href;
  if (hasDetail(s)) return `/servicios/${s.slug}`;
  return s.galleryCategory ? `/obras?categoria=${s.galleryCategory}` : "/servicios";
}
