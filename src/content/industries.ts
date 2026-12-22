/**
 * Sectores atendidos, armados a partir de los títulos de obra de la galería
 * publicada en cimomet.ar (relevada 02/12/2026). Las descripciones resumen
 * los trabajos que figuran en esos títulos; no agregan capacidades nuevas.
 *
 * Pendiente: autorización para mencionar cada cliente y confirmación de los
 * sectores con Comercial/Ingeniería. No crear páginas propias por sector hasta
 * tener contenido aprobado (CLAUDE.md §5).
 */

export type Industry = {
  slug: string;
  title: string;
  summary: string;
  /** Clientes u obras tal como aparecen en los títulos de la galería. */
  references: string[];
  photoId: string;
};

export const industriesNote =
  "Clientes tomados de los títulos de la galería actual: confirmar autorización para mencionarlos.";

export const industries: Industry[] = [
  {
    slug: "agroindustria-y-puertos",
    title: "Agroindustria y puertos",
    summary: "Plantas de biodiésel y aceites, tanques, celdas y estructuras portuarias.",
    references: ["AGD", "Renova", "Cargill", "COFCO", "Puerto Quequén"],
    photoId: "cargill-saci-ingeniera-fabricacin-y-montaje-planta-biodiesel-9",
  },
  {
    slug: "petroleo-y-gas",
    title: "Petróleo y gas",
    summary: "Manifolds, skids, torres y equipos a presión.",
    references: ["YPF", "Techint", "TGS", "PCR", "Esso"],
    photoId: "equipo-manifold-ypf-vaca-muerta",
  },
  {
    slug: "mineria",
    title: "Minería",
    summary: "Naves, celdas columnares, vagones y equipos para planta.",
    references: ["Minera Alumbrera", "Barrick Gold", "Cerro Negro", "Don Nicolás"],
    photoId: "ingenieria-y-construccion-nave-barrick-gold-san-juan-2-scaled",
  },
  {
    slug: "siderurgia",
    title: "Siderurgia",
    summary: "Naves, hornos, ductos, vigas portagrúa y cintas transportadoras.",
    references: ["Siderar-Ternium", "Siderca", "ArcelorMittal", "Laminados Industriales"],
    photoId: "ingenieria-construccion-y-montaje-nave-de-rollo-siderca-1",
  },
  {
    slug: "cemento",
    title: "Cemento",
    summary: "Ductos de calcinador, silos, plataformas y ciclones de molienda.",
    references: ["Cemento Avellaneda", "Loma Negra", "Minetti", "Polysius"],
    photoId: "ingenieria-y-construccion-ductos-del-calcinador-cemento-avellaneda-ola",
  },
  {
    slug: "energia",
    title: "Energía",
    summary: "Ductos y equipos para centrales termoeléctricas.",
    references: ["Termoeléctrica Ensenada Barragán"],
    photoId: "construccion-de-ductos-termoelectrica-ensenada-scaled",
  },
];
