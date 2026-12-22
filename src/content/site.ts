/**
 * Datos institucionales.
 * Origen: sitio público https://cimomet.ar/nuevo/ (relevado 02/12/2026).
 * Todo lo que tenga `verified: false` debe validarse con Cimomet antes de publicar.
 * Esta capa se reemplazará por el CMS (tabla site_settings) en la etapa 4.
 */

export type Verifiable<T> = { value: T; verified: boolean; note?: string };

export const site = {
  name: "Cimomet S.A.",
  shortName: "Cimomet",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Construcción e ingeniería industrial",
  description:
    "Construcción e ingeniería industrial, enfocada en estructuras metálicas para sectores como energía, minería y agroindustria.",
  contact: {
    // Línea de contacto indicada por Cimomet el 21/12/2026 (reemplaza los fijos 456 0288/89).
    whatsapp: {
      label: "+54 9 341 355-2100",
      e164: "+5493413552100",
      href: `https://wa.me/5493413552100?text=${encodeURIComponent("Hola Cimomet, quiero hacer una consulta.")}`,
    },
    email: "administracion@cimomet.com.ar",
    // Dirección indicada por Cimomet el 21/12/2026: la calle Biedma pasó a llamarse Juan XXIII.
    address: {
      street: "Juan XXIII 7473",
      formerName: "ex Biedma",
      city: "Rosario",
      region: "Santa Fe",
      country: "Argentina",
    },
    // Se busca por nombre de la empresa + dirección para que Maps abra la ficha de Cimomet S.A.
    // Mejor aún: reemplazar por el enlace "Compartir" de la ficha oficial en Google Maps.
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      "Cimomet S.A., Juan XXIII 7473, Rosario, Santa Fe, Argentina",
    )}`,
    verified: false,
    note: "Confirmar vigencia y si existe un contacto comercial dedicado.",
  },
} as const;

export type Metric = {
  value: string;
  label: string;
  verified: boolean;
  note?: string;
};

/** Cifras publicadas en la portada actual. Sin fecha de referencia todavía. */
export const metrics: Metric[] = [
  {
    value: "60+",
    label: "Años",
    verified: false,
    note: "Validar definición y fecha de referencia. No inferir año de fundación.",
  },
  { value: "4ta.", label: "Generación", verified: false },
  {
    value: "18.000 m²",
    label: "Planta industrial",
    verified: false,
    note: "La página de empresa indica administración + planta fabril.",
  },
  {
    value: "100+",
    label: "Proyectos industriales",
    verified: false,
    note: "Definir qué cuenta como proyecto. La galería tiene 215 entradas, no 215 obras.",
  },
];

export const mainNav = [
  { href: "/empresa", label: "Empresa" },
  { href: "/servicios", label: "Servicios" },
  { href: "/obras", label: "Obras" },
  { href: "/calidad", label: "Calidad" },
  { href: "/conocimiento", label: "Novedades" },
] as const;

export const careers = {
  href: "/trabaja-con-nosotros",
  label: "Trabajá con nosotros",
  // Formulario de Google que ya usa RR.HH. (enlace "Carga tu CV" de cimomet.ar, relevado 21/12/2026).
  // Las respuestas alimentan la base de postulantes de Cimomet; no se guardan en este sitio.
  formUrl: "https://forms.gle/Svhju42Hmn9hhvXD9",
  formLabel: "Cargá tu CV",
  // Alternativa si el formulario no carga.
  email: "administracion@cimomet.com.ar",
  verified: false,
} as const;
