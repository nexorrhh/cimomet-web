import { asset } from "@/lib/asset";
/**
 * Sistema de gestión de calidad: certificación y política.
 * Fuente: carpeta ISO/ entregada por Cimomet el 21/12/2026 (originales fuera de git).
 *
 * IMPORTANTE (logos): la organización ISO no autoriza el uso de su logo a empresas
 * certificadas. Se usa la MARCA DEL ORGANISMO CERTIFICADOR (DNV), sin modificarla.
 *
 * El alcance certificado NO incluye montaje: no asociar la marca a ese servicio.
 */

export type Certification = {
  standard: string;
  scope: string; // alcance EXACTO tal como figura en el certificado
  sites: string[]; // sedes tal como figuran en el certificado
  certifier: string;
  accreditation?: string;
  certificateNumber: string;
  initialCertificationAt: string; // ISO yyyy-mm-dd
  issuedAt: string;
  validFrom: string;
  expiresAt: string; // último día de validez
  pdf?: string;
  certifierMark?: { src: string; width: number; height: number; alt: string };
};

export type QualityPolicy = {
  paragraphs: string[];
  commitments: string[];
  version: string;
  approvedAt: string; // yyyy-mm
  approvedBy: string;
  pdf?: string;
};

export const certifierMark = {
  src: asset("/calidad/dnv-iso-9001.png"),
  width: 525,
  height: 525,
  alt: "Certificación del sistema de calidad DNV ISO 9001",
} as const;

export const certification: Certification | null = {
  standard: "ISO 9001:2015",
  scope:
    "Comercialización, diseño, desarrollo y fabricación de estructuras metálicas, calderería, tanques de almacenaje y recipientes a presión.",
  sites: ["Biedma 7473, Rosario, Provincia de Santa Fe, Argentina"],
  certifier: "DNV Business Assurance",
  accreditation: "Acreditación ANAB · Miembro IAF MLA",
  certificateNumber: "C595160",
  initialCertificationAt: "2008-04-11",
  issuedAt: "2026-03-16",
  validFrom: "2026-04-11",
  expiresAt: "2029-04-10",
  pdf: asset("/calidad/certificado-iso-9001-dnv-c595160.pdf"),
  certifierMark,
};

/** Transcripción textual del documento aprobado (no editar sin nueva revisión). */
export const qualityPolicy: QualityPolicy | null = {
  paragraphs: [
    "La Dirección de Cimomet S.A. tiene el firme propósito de sostener y mejorar la posición obtenida por la empresa en el mercado nacional y países limítrofes, produciendo bienes y servicios con la calidad adecuada y a precios competitivos.",
    "Por tal motivo se compromete, junto con su personal, a realizar el esfuerzo necesario para controlar los factores que influyen sobre sistemas, procesos y productos, basándose en los siguientes principios:",
  ],
  commitments: [
    "Satisfacer las necesidades y expectativas de los clientes, en tiempo, forma y a precios competitivos.",
    "Cumplir con los requisitos indispensables y necesarios.",
    "Enfatizar sobre la mejora de la rentabilidad, reduciendo costos innecesarios y aumentando la productividad.",
    "Promover constantemente la mejora continua del Sistema de Gestión de la Calidad y sus procesos, como filosofía de trabajo en la empresa.",
    "Capacitar y motivar continuamente a todo el personal, insistiendo en mantener la seguridad, el orden y la limpieza en nuestro establecimiento.",
    "Incrementar ventas en forma permanente, para reducir costos en beneficios de todos.",
  ],
  version: "2",
  approvedAt: "2016-09",
  approvedBy: "Hernán Cimolai, Presidente",
  pdf: asset("/calidad/politica-de-calidad-rev2.pdf"),
};

/** Faltantes visibles solo en desarrollo. */
export const qualityPending: string[] = [
  ...(certification ? [] : ["Certificado ISO 9001:2015 vigente (PDF)."]),
  ...(qualityPolicy ? [] : ["Política de calidad aprobada."]),
  "Reglamento de uso de la marca DNV (tamaño mínimo, área de respeto): confirmar que la aplicación en el sitio lo cumple.",
];

/** Año desde el que la empresa está certificada (dato del certificado). */
export const certifiedSinceYear = certification ? new Date(certification.initialCertificationAt).getUTCFullYear() : null;
