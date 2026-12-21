/**
 * Novedades iniciales: los tres borradores del prototipo, armados solo con texto
 * ya publicado por Cimomet. Se cargan en el panel como BORRADOR con
 * `npm run cms:seed`. Desde entonces, las novedades viven en el panel.
 */
import { sitePhotos } from "../src/content/gallery";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "img"; photoId: string; caption: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover: string;
  status: "draft" | "review" | "published" | "archived";
  publishedAt?: string;
  updatedAt?: string;
  author?: string;
  reviewer?: string;
  pendingNote?: string;
  blocks: Block[];
};

export const articles: Article[] = [
  {
    slug: "como-controlamos-la-calidad",
    title: "Del plan de inspección al Data Book: cómo controlamos la calidad",
    excerpt: "Las etapas de control que acompañan cada pieza, desde la recepción del material hasta el despacho.",
    category: "Calidad y trazabilidad",
    cover: sitePhotos.welder,
    status: "draft",
    pendingNote: "Falta autor, revisor técnico y fecha.",
    blocks: [
      {
        type: "p",
        text: "La empresa se encuentra certificada según la Norma Internacional ISO 9001:2015 y asegura la trazabilidad de sus productos mediante un manual de garantía de calidad, mandatario para todos los sectores.",
      },
      { type: "h2", text: "Etapas del control" },
      {
        type: "ul",
        items: [
          "Plan de inspección y ensayos.",
          "Recepción e inspección de insumos y materiales.",
          "Control de calidad preventivo según plan de inspección y ensayos.",
          "Trazabilidad.",
          "Ensayos no destructivos de acuerdo a especificación.",
          "Verificación final.",
          "Elaboración de protocolo de control para despacho.",
          "Elaboración de Data Book.",
        ],
      },
      {
        type: "p",
        text: "El objetivo: que el producto final cumpla con las especificaciones y normas exigidas por cada cliente.",
      },
    ],
  },
  {
    slug: "ingenieria-del-anteproyecto-a-conforme-a-obra",
    title: "Ingeniería propia: del anteproyecto a los planos conforme a obra",
    excerpt: "Qué resuelve el departamento de ingeniería en cada etapa del proyecto.",
    category: "Ingeniería y diseño",
    cover: sitePhotos.structures,
    status: "draft",
    pendingNote: "Falta autor, revisor y ampliación técnica (software, normas de cálculo).",
    blocks: [
      {
        type: "p",
        text: "La implementación de las más modernas tecnologías que hoy ofrece el mercado se aplica para obtener las mejores soluciones a proyectos y obras en general.",
      },
      { type: "h2", text: "Alcance" },
      {
        type: "ul",
        items: [
          "Anteproyectos constructivos en general.",
          "Cálculo e ingeniería estructural.",
          "Ingeniería de detalle.",
          "Ingeniería constructiva y de montaje.",
          "Planos conforme a obra.",
        ],
      },
    ],
  },
  {
    slug: "nuevo-puerto-agd-timbues",
    title: "Nuevo puerto de AGD en Timbúes",
    excerpt: "Ingeniería, construcción y montaje en una de las obras portuarias de la región.",
    category: "Casos de estudio",
    cover: sitePhotos.aerial,
    status: "draft",
    pendingNote: "Confirmar alcance real de la participación, magnitudes y autorización del cliente para divulgar.",
    blocks: [
      {
        type: "p",
        text: "Registro de los trabajos de ingeniería, construcción y montaje en el nuevo puerto de AGD en Timbúes, Santa Fe.",
      },
      {
        type: "img",
        photoId: sitePhotos.hero,
        caption: "Silos y estructuras de transferencia durante el montaje.",
      },
      {
        type: "img",
        photoId: sitePhotos.aerial,
        caption: "Vista aérea del sector de descarga de camiones.",
      },
    ],
  },
];
