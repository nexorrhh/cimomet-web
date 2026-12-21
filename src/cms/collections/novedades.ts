import { APIError, type CollectionBeforeChangeHook, type CollectionConfig } from "payload";
import { services } from "../../content/services";
import { hasRole, isAdmin, isStaff } from "../roles";
import { revalidateSite } from "../revalidate";

/** Categorías editoriales (CLAUDE.md §6). */
export const CATEGORIAS = [
  "Ingeniería y diseño",
  "Fabricación",
  "Montaje",
  "Calidad y trazabilidad",
  "Industrias",
  "Casos de estudio",
  "Novedades institucionales",
] as const;

export const ESTADOS = [
  { label: "Borrador — todavía la estoy escribiendo", value: "borrador" },
  { label: "Lista para revisar", value: "en_revision" },
  { label: "Publicada — se ve en el sitio", value: "publicado" },
  { label: "Archivada — oculta", value: "archivado" },
] as const;

/** Texto plano del contenido (para armar el resumen automático). */
function textoPlano(node: unknown, out: string[] = []): string[] {
  if (!node || typeof node !== "object") return out;
  const n = node as { type?: string; text?: string; children?: unknown[]; root?: unknown };
  if (n.root) return textoPlano(n.root, out);
  if (n.type === "text" && n.text) out.push(n.text);
  for (const c of n.children ?? []) textoPlano(c, out);
  if (n.type === "paragraph" || n.type === "heading" || n.type === "listitem") out.push(" ");
  return out;
}

function resumenDesde(contenido: unknown): string {
  const t = textoPlano(contenido).join("").replace(/\s+/g, " ").trim();
  if (t.length <= 200) return t;
  const corte = t.slice(0, 200);
  return corte.slice(0, corte.lastIndexOf(" ")) + "…";
}

function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/**
 * Flujo: borrador → en revisión → publicado → archivado.
 * - Un editor solo mueve entre borrador y en revisión, y no puede tocar algo publicado.
 * - Publicar exige que el revisor confirme el permiso de las fotos.
 * - Autor, revisor técnico y resumen se completan solos si quedan vacíos.
 * - Se registra quién creó y quién modificó (además del historial de versiones).
 */
const flujoDePublicacion: CollectionBeforeChangeHook = async ({ data, originalDoc, req, operation }) => {
  const user = req.user;
  const prev: string = originalDoc?.estado ?? "borrador";
  const merged = { ...originalDoc, ...data };
  const next: string = merged.estado ?? "borrador";
  const puedePublicar = hasRole(user, "administrador", "revisor");

  if (!puedePublicar) {
    if (prev === "publicado" || prev === "archivado") {
      throw new APIError("Esta novedad ya fue publicada: solo un revisor puede modificarla.", 403, undefined, true);
    }
    if (next === "publicado" || next === "archivado") {
      throw new APIError("Solo un revisor puede publicar o archivar. Pasala a «En revisión».", 403, undefined, true);
    }
  }

  // Lo que se puede completar solo, se completa solo.
  if (!merged.extracto && merged.contenido) data.extracto = resumenDesde(merged.contenido);
  if (!merged.autor && user?.nombre) data.autor = user.nombre;

  if (next === "publicado") {
    // Quien publica (revisor) queda como revisor técnico si nadie lo indicó.
    if (!merged.revisorTecnico && user?.nombre) data.revisorTecnico = user.nombre;
    if (!merged.fotosAutorizadas) {
      throw new APIError(
        "Para publicar, marcá la casilla «Tenemos permiso para mostrar estas fotos».",
        400,
        undefined,
        true,
      );
    }
    if (!merged.fechaPublicacion) data.fechaPublicacion = new Date().toISOString();
  }

  if (user) {
    if (operation === "create") data.creadoPor = user.id;
    data.actualizadoPor = user.id;
  }
  return data;
};

export const Novedades: CollectionConfig = {
  slug: "novedades",
  typescript: { interface: "Novedad" },
  labels: { singular: "Novedad", plural: "Novedades" },
  admin: {
    useAsTitle: "titulo",
    defaultColumns: ["titulo", "categoria", "estado", "fechaPublicacion", "updatedAt"],
    listSearchableFields: ["titulo", "extracto"],
    group: "Contenido",
    description:
      "Para cargar una novedad: «Crear nuevo» → escribí el título, elegí una foto y escribí el texto → Guardar. Cuando esté lista, cambiá el estado a «Lista para revisar».",
  },
  versions: { maxPerDoc: 30 },
  access: {
    // El público solo ve lo publicado, incluso llamando directo a la API.
    read: ({ req: { user } }) => (hasRole(user, "administrador", "revisor", "editor") ? true : { estado: { equals: "publicado" } }),
    create: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  fields: [
    // ── Lo único obligatorio: título, foto y texto ──────────────────────────
    {
      name: "titulo",
      label: "Título",
      type: "text",
      required: true,
      maxLength: 110,
      admin: { placeholder: "Ej.: Montamos las galerías de embarque del puerto de Timbúes" },
    },
    {
      name: "portada",
      label: "Foto principal",
      type: "upload",
      relationTo: "medios",
      required: true,
      admin: { description: "Elegí una foto ya cargada o subí una nueva desde tu computadora." },
    },
    {
      name: "contenido",
      label: "Texto",
      type: "richText",
      required: true,
      admin: {
        description: "Escribí como en Word. Con la barra de arriba podés poner títulos, negrita, listas o agregar más fotos.",
      },
    },

    // ── Opcional: plegado para no molestar ──────────────────────────────────
    {
      type: "collapsible",
      label: "Más opciones (no hace falta completarlas)",
      admin: { initCollapsed: true },
      fields: [
        {
          name: "extracto",
          label: "Resumen",
          type: "textarea",
          maxLength: 220,
          admin: {
            description: "Si lo dejás vacío, se arma solo con el comienzo del texto. Se ve debajo del título en las tarjetas y en Google.",
          },
        },
        {
          type: "row",
          fields: [
            {
              name: "autor",
              label: "Quién la firma",
              type: "text",
              admin: { width: "50%", description: "Si lo dejás vacío, va tu nombre." },
            },
            {
              name: "revisorTecnico",
              label: "Quién revisó los datos técnicos",
              type: "text",
              admin: { width: "50%", description: "Si lo dejás vacío, va el nombre de quien la publica." },
            },
          ],
        },
        {
          name: "servicios",
          label: "Servicios relacionados",
          type: "select",
          hasMany: true,
          options: services.map((s) => ({ label: s.shortTitle, value: s.slug })),
          admin: { description: "Aparecen como enlaces al final de la publicación." },
        },
        {
          name: "seo",
          label: "Cómo se ve en Google",
          type: "group",
          admin: { description: "Si se deja vacío, se usan el título y el resumen." },
          fields: [
            { name: "titulo", label: "Título para Google", type: "text", maxLength: 60 },
            { name: "descripcion", label: "Descripción para Google", type: "textarea", maxLength: 160 },
          ],
        },
        {
          name: "slug",
          label: "Dirección de la página",
          type: "text",
          required: true,
          unique: true,
          index: true,
          admin: {
            description: "Se arma sola a partir del título (por ejemplo cimomet.com.ar/conocimiento/montaje-puerto). No hace falta tocarla.",
          },
          hooks: {
            beforeValidate: [({ value, data }) => slugify(String(value || data?.titulo || ""))],
          },
        },
        {
          type: "row",
          fields: [
            {
              name: "fechaPublicacion",
              label: "Fecha de publicación",
              type: "date",
              admin: { width: "50%", date: { displayFormat: "dd/MM/yyyy" }, description: "Se completa sola al publicar." },
            },
            {
              name: "fechaActualizacion",
              label: "Fecha de actualización",
              type: "date",
              admin: {
                width: "50%",
                date: { displayFormat: "dd/MM/yyyy" },
                description: "Solo si después se corrigió algo importante.",
              },
            },
          ],
        },
      ],
    },

    // ── Barra lateral ───────────────────────────────────────────────────────
    {
      name: "estado",
      label: "Estado",
      type: "select",
      required: true,
      defaultValue: "borrador",
      options: [...ESTADOS],
      index: true,
      admin: {
        position: "sidebar",
        description: "Cuando termines, elegí «Lista para revisar» y guardá. La publica un revisor.",
      },
    },
    {
      name: "fotosAutorizadas",
      label: "Tenemos permiso para mostrar estas fotos",
      type: "checkbox",
      defaultValue: false,
      access: {
        update: ({ req: { user } }) => hasRole(user, "administrador", "revisor"),
        create: ({ req: { user } }) => hasRole(user, "administrador", "revisor"),
      },
      admin: {
        position: "sidebar",
        description: "Lo marca el revisor antes de publicar: fotos propias o con autorización del cliente.",
        condition: (_data, _sibling, { user }) => hasRole(user as never, "administrador", "revisor"),
      },
    },
    {
      name: "categoria",
      label: "Tema",
      type: "select",
      required: true,
      defaultValue: "Casos de estudio",
      options: CATEGORIAS.map((c) => ({ label: c, value: c })),
      admin: { position: "sidebar" },
    },
    {
      name: "creadoPor",
      label: "Creada por",
      type: "relationship",
      relationTo: "usuarios",
      admin: { position: "sidebar", readOnly: true },
    },
    {
      name: "actualizadoPor",
      label: "Último cambio",
      type: "relationship",
      relationTo: "usuarios",
      admin: { position: "sidebar", readOnly: true },
    },
  ],
  hooks: {
    beforeChange: [flujoDePublicacion],
    afterChange: [() => revalidateSite("novedades")],
    afterDelete: [() => revalidateSite("novedades")],
  },
};
