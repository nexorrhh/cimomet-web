/**
 * Categorías de la galería actual (https://cimomet.ar/nuevo/obras-realizadas/).
 * Los conteos son ENTRADAS DE GALERÍA (fotos), no obras únicas: varios títulos
 * se repiten. La deduplicación por identidad de proyecto queda pendiente.
 */

export type GalleryCategory = {
  slug: string;
  title: string;
  galleryEntries: number;
};

export const galleryCategories: GalleryCategory[] = [
  { slug: "montaje", title: "Área de Montaje", galleryEntries: 45 },
  {
    slug: "calderia-equipos-especiales-tanques",
    title: "Calderería | Equipos especiales | Tanques API",
    galleryEntries: 63,
  },
  {
    slug: "construcciones-metalmecanicas",
    title: "Construcciones Metalmecánicas",
    galleryEntries: 62,
  },
  { slug: "petroleo-gas-mineria", title: "Petróleo Gas Minería", galleryEntries: 45 },
];

/**
 * Candidatos a caso de estudio mencionados en CLAUDE.md. NO publicar hasta
 * aprobar denominación, participación, divulgación y fotografías.
 */
export const candidateProjects = [
  "Equipo manifold YPF – Vaca Muerta",
  "Ingeniería, construcción y montaje nuevo puerto AGD (Timbúes)",
  "Instalaciones Cemento Avellaneda (Olavarría)",
  "Proyectos Cargill / COFCO",
] as const;
