/**
 * Prueba de permisos y flujo de publicación del panel (CLAUDE.md §12).
 * Corre contra una base TEMPORAL: DATABASE_URL=file:./data/prueba.db
 *   npm run cms:test
 * Usa la API local con `overrideAccess: false`, igual que un usuario real.
 */
import path from "path";
import config from "@payload-config";
import { getPayload } from "payload";

if (!process.env.DATABASE_URL?.includes("prueba")) {
  console.error("Usar una base de prueba: DATABASE_URL=file:./data/prueba.db");
  process.exit(1);
}

const payload = await getPayload({ config });
let fallas = 0;
function ok(cond: boolean, msg: string) {
  console.log(`${cond ? "  OK " : "  FALLA"}  ${msg}`);
  if (!cond) fallas++;
}
async function falla(fn: () => Promise<unknown>) {
  try {
    await fn();
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  }
}

// Usuarios ficticios de prueba (base temporal).
const pass = "Prueba-" + Math.random().toString(36).slice(2);
const mk = (nombre: string, rol: "administrador" | "editor" | "revisor") =>
  payload.create({ collection: "usuarios", data: { nombre, email: `${rol}@prueba.local`, password: pass, rol, activo: true } });
const admin = await mk("Admin Prueba", "administrador");
const editor = await mk("Editor Prueba", "editor");
const revisor = await mk("Revisor Prueba", "revisor");
const as = (user: typeof admin) => ({ user: { ...user, collection: "usuarios" as const }, overrideAccess: false });

const foto = await payload.create({
  collection: "medios",
  data: { alt: "Foto de prueba", derechos: "pendiente" },
  filePath: path.resolve("public/obras/trabajos-de-nuestros-soldadores-en-campo-scaled.webp"),
});
const contenido = { root: { type: "root", format: "", indent: 0, version: 1, direction: "ltr", children: [{ type: "paragraph", format: "", indent: 0, version: 1, direction: "ltr", textFormat: 0, textStyle: "", children: [{ type: "text", text: "Texto de prueba.", format: 0, detail: 0, mode: "normal", style: "", version: 1 }] }] } } as never;

console.log("\nEditor");
const nota = await payload.create({
  collection: "novedades",
  data: { titulo: "Nota de prueba", slug: "", estado: "borrador", categoria: "Fabricación", portada: foto.id, contenido },
  ...as(editor),
});
ok(nota.estado === "borrador" && nota.slug === "nota-de-prueba", "crea un borrador con slug automático");
ok(nota.extracto === "Texto de prueba." && nota.autor === "Editor Prueba", "completa solo el resumen y el autor");
ok(nota.creadoPor === editor.id || (typeof nota.creadoPor === "object" && nota.creadoPor?.id === editor.id), "registra quién lo creó");
ok(!!(await falla(() => payload.update({ collection: "novedades", id: nota.id, data: { estado: "publicado" }, ...as(editor) }))), "NO puede publicar");
const enRev = await payload.update({ collection: "novedades", id: nota.id, data: { estado: "en_revision" }, ...as(editor) });
ok(enRev.estado === "en_revision", "puede pasarla a revisión");
ok(!!(await falla(() => payload.delete({ collection: "novedades", id: nota.id, ...as(editor) }))), "NO puede borrar");
const yo = await payload.update({ collection: "usuarios", id: editor.id, data: { rol: "administrador" }, ...as(editor) });
ok(yo.rol === "editor", "NO puede cambiarse el rol");
ok(!!(await falla(() => payload.create({ collection: "usuarios", data: { nombre: "X", email: "x@prueba.local", password: pass, rol: "editor" }, ...as(editor) }))), "NO puede crear usuarios");

console.log("\nRevisor");
await payload.update({ collection: "novedades", id: nota.id, data: { fotosAutorizadas: true }, ...as(editor) }).catch(() => null);
ok((await payload.findByID({ collection: "novedades", id: nota.id })).fotosAutorizadas !== true, "el editor NO puede confirmar el permiso de las fotos");
const msg = await falla(() => payload.update({ collection: "novedades", id: nota.id, data: { estado: "publicado" }, ...as(revisor) }));
ok(!!msg && msg.includes("permiso"), `exige confirmar el permiso de las fotos → «${msg}»`);
const pub = await payload.update({
  collection: "novedades",
  id: nota.id,
  data: { estado: "publicado", fotosAutorizadas: true },
  ...as(revisor),
});
ok(pub.estado === "publicado" && !!pub.fechaPublicacion, "publica y se completa la fecha de publicación");
ok(pub.revisorTecnico === "Revisor Prueba", "quien publica queda como revisor técnico");

console.log("\nEditor sobre algo publicado");
ok(!!(await falla(() => payload.update({ collection: "novedades", id: nota.id, data: { titulo: "Cambio" }, ...as(editor) }))), "NO puede modificarla");

console.log("\nPúblico (sin usuario)");
const borrador = await payload.create({
  collection: "novedades",
  data: { titulo: "Borrador oculto", slug: "", estado: "borrador", categoria: "Montaje", portada: foto.id, contenido },
  ...as(editor),
});
const publico = await payload.find({ collection: "novedades", overrideAccess: false });
ok(publico.docs.length === 1 && publico.docs[0].estado === "publicado", "solo ve lo publicado");
ok(!!(await falla(() => payload.findByID({ collection: "novedades", id: borrador.id, overrideAccess: false }))), "NO accede a un borrador por id");
const usuariosPublico = await falla(() => payload.find({ collection: "usuarios", overrideAccess: false }));
ok(!!usuariosPublico, "NO lista usuarios");

console.log("\nUsuario desactivado");
await payload.update({ collection: "usuarios", id: revisor.id, data: { activo: false }, ...as(admin) });
ok(!!(await falla(() => payload.login({ collection: "usuarios", data: { email: "revisor@prueba.local", password: pass } }))), "NO puede iniciar sesión");

console.log("\nHistorial");
const versiones = await payload.findVersions({ collection: "novedades", where: { parent: { equals: nota.id } } });
ok(versiones.totalDocs >= 3, `guarda versiones anteriores (${versiones.totalDocs})`);

// Limpieza: la foto de prueba también se copió a media/.
await payload.delete({ collection: "novedades", where: { id: { exists: true } } });
await payload.delete({ collection: "medios", id: foto.id });

console.log(fallas ? `\n${fallas} prueba(s) fallaron.` : "\nTodas las pruebas pasaron.");
process.exit(fallas ? 1 : 0);
