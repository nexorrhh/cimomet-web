/**
 * Roles del panel (CLAUDE.md §8). Los permisos se aplican en el servidor
 * (access control de Payload), no ocultando botones.
 *
 * - administrador: usuarios y configuración; puede todo.
 * - revisor: aprueba, publica, despublica y archiva.
 * - editor: crea y edita borradores y fotos; los manda a revisión.
 */
export const ROLES = [
  { label: "Administrador", value: "administrador" },
  { label: "Revisor / publicador", value: "revisor" },
  { label: "Editor", value: "editor" },
] as const;

export type Rol = (typeof ROLES)[number]["value"];

type MaybeUser = { rol?: Rol | null; activo?: boolean | null } | null | undefined;

export function hasRole(user: MaybeUser, ...roles: Rol[]): boolean {
  return Boolean(user && user.activo !== false && user.rol && roles.includes(user.rol));
}

export const isAdmin = ({ req }: { req: { user?: MaybeUser | null } }) => hasRole(req.user, "administrador");
export const isStaff = ({ req }: { req: { user?: MaybeUser | null } }) =>
  hasRole(req.user, "administrador", "revisor", "editor");
