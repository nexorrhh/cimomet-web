import { APIError, type CollectionConfig } from "payload";
import { hasRole, isAdmin, ROLES } from "../roles";

export const Usuarios: CollectionConfig = {
  slug: "usuarios",
  typescript: { interface: "Usuario" },
  labels: { singular: "Usuario", plural: "Usuarios" },
  auth: {
    // Bloqueo tras intentos fallidos y sesión de una jornada laboral.
    maxLoginAttempts: 5,
    lockTime: 15 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
  },
  admin: {
    useAsTitle: "nombre",
    defaultColumns: ["nombre", "email", "rol", "activo"],
    group: "Administración",
    description: "Personas con acceso al panel. Solo un administrador puede crear usuarios o cambiar roles.",
  },
  access: {
    // Cada uno ve y edita su propio perfil; el administrador ve a todos.
    read: ({ req: { user } }) => (hasRole(user, "administrador") ? true : user ? { id: { equals: user.id } } : false),
    create: isAdmin,
    update: ({ req: { user } }) => (hasRole(user, "administrador") ? true : user ? { id: { equals: user.id } } : false),
    delete: isAdmin,
    unlock: isAdmin,
  },
  fields: [
    { name: "nombre", type: "text", required: true, label: "Nombre y apellido" },
    {
      name: "rol",
      type: "select",
      required: true,
      // Sin sesión solo se llega desde «crear primer usuario», que siempre es administrador.
      defaultValue: ({ user }) => (user ? "editor" : "administrador"),
      options: [...ROLES],
      saveToJWT: true,
      access: { create: isAdmin, update: isAdmin },
      admin: { description: "Editor: escribe. Revisor: aprueba y publica. Administrador: además gestiona usuarios." },
    },
    {
      name: "activo",
      type: "checkbox",
      defaultValue: true,
      saveToJWT: true,
      access: { create: isAdmin, update: isAdmin },
      admin: { description: "Desmarcar para quitar el acceso sin borrar el historial de la persona." },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        // El primer usuario del sistema (pantalla "crear primer usuario") es administrador.
        if (operation === "create") {
          const { totalDocs } = await req.payload.count({ collection: "usuarios", req, overrideAccess: true });
          if (totalDocs === 0) {
            data.rol = "administrador";
            data.activo = true;
          }
        }
        return data;
      },
    ],
    beforeLogin: [
      ({ user }) => {
        if (user.activo === false) throw new APIError("Usuario desactivado. Consultá con un administrador.", 403, undefined, true);
        return user;
      },
    ],
  },
};
