import path from "path";
import { fileURLToPath } from "url";
import type { CollectionConfig } from "payload";
import { hasRole, isAdmin, isStaff } from "../roles";
import { revalidateSite } from "../revalidate";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export const Medios: CollectionConfig = {
  slug: "medios",
  typescript: { interface: "Medio" },
  labels: { singular: "Foto", plural: "Fotos" },
  admin: {
    group: "Contenido",
    defaultColumns: ["filename", "alt", "derechos", "updatedAt"],
    description: "Todas las fotos cargadas. Se pueden subir acá o directamente desde una novedad.",
  },
  access: {
    // Prototipo: lectura pública. En producción, las fotos sin derechos
    // aprobados deberían ir a almacenamiento privado (CLAUDE.md §10).
    read: () => true,
    create: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  upload: {
    staticDir: path.resolve(dirname, "../../../media"),
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    // Se guarda un original reducido y dos tamaños livianos en WebP.
    resizeOptions: { width: 2400, withoutEnlargement: true },
    formatOptions: { format: "webp", options: { quality: 82 } },
    imageSizes: [
      { name: "tarjeta", width: 800, formatOptions: { format: "webp", options: { quality: 75 } } },
      { name: "grande", width: 1600, formatOptions: { format: "webp", options: { quality: 78 } } },
    ],
    adminThumbnail: "tarjeta",
    focalPoint: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "¿Qué se ve en la foto? (opcional)",
      admin: {
        placeholder: "Ej.: Montaje de la galería de embarque con grúa",
        description: "Una frase corta. Ayuda a Google y a personas con dificultades visuales.",
      },
    },
    {
      name: "derechos",
      type: "select",
      required: true,
      defaultValue: "pendiente",
      label: "Permiso de uso",
      options: [
        { label: "Pendiente de confirmar", value: "pendiente" },
        { label: "Foto propia, sin datos de terceros", value: "propia" },
        { label: "Autorizada por el cliente", value: "cliente" },
      ],
      admin: {
        position: "sidebar",
        description: "Lo completa el revisor.",
        condition: (_data, _sibling, { user }) => hasRole(user as never, "administrador", "revisor"),
      },
      access: {
        // Solo revisor o administrador confirman permisos.
        update: ({ req: { user } }) => hasRole(user, "administrador", "revisor"),
      },
    },
    {
      name: "notaDerechos",
      type: "text",
      label: "Detalle del permiso",
      admin: {
        position: "sidebar",
        condition: (_data, _sibling, { user }) => hasRole(user as never, "administrador", "revisor"),
      },
    },
  ],
  hooks: {
    afterChange: [() => revalidateSite("novedades")],
    afterDelete: [() => revalidateSite("novedades")],
  },
};
