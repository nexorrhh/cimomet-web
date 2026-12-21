/**
 * Carga inicial del panel: crea las novedades del prototipo como BORRADOR,
 * subiendo sus fotos a "Fotos" con permiso de uso «pendiente».
 * Es idempotente: si una novedad o foto ya existe, no la duplica.
 *
 * Uso:  npm run cms:seed
 */
import path from "path";
import config from "@payload-config";
import { getPayload } from "payload";
import { getPhoto } from "../src/content/gallery";
import { articles, type Block } from "./novedades-iniciales";

const payload = await getPayload({ config });

async function medioPara(photoId: string, alt: string): Promise<number> {
  const photo = getPhoto(photoId);
  const filename = path.basename(photo.src);
  const found = await payload.find({ collection: "medios", where: { filename: { equals: filename } }, limit: 1, depth: 0 });
  if (found.docs[0]) return found.docs[0].id;
  const doc = await payload.create({
    collection: "medios",
    data: { alt, derechos: "pendiente", notaDerechos: "Foto de la galería del sitio anterior. Confirmar permiso." },
    filePath: path.resolve(process.cwd(), "public", photo.src.replace(/^\//, "")),
  });
  return doc.id;
}

const text = (t: string) => ({ type: "text", text: t, format: 0, detail: 0, mode: "normal", style: "", version: 1 });
const base = { format: "", indent: 0, version: 1, direction: "ltr" as const };

async function toLexical(blocks: Block[]) {
  const children = [];
  for (const b of blocks) {
    if (b.type === "p") children.push({ ...base, type: "paragraph", textFormat: 0, textStyle: "", children: [text(b.text)] });
    if (b.type === "h2") children.push({ ...base, type: "heading", tag: "h2", children: [text(b.text)] });
    if (b.type === "ul")
      children.push({
        ...base,
        type: "list",
        listType: "bullet",
        start: 1,
        tag: "ul",
        children: b.items.map((it, i) => ({ ...base, type: "listitem", value: i + 1, children: [text(it)] })),
      });
    if (b.type === "img")
      children.push({ type: "upload", relationTo: "medios", value: await medioPara(b.photoId, b.caption), fields: null, format: "", version: 3 });
  }
  return { root: { ...base, type: "root", children } };
}

for (const a of articles) {
  const exists = await payload.find({ collection: "novedades", where: { slug: { equals: a.slug } }, limit: 1, depth: 0 });
  if (exists.docs[0]) {
    console.log(`= ya existe: ${a.slug}`);
    continue;
  }
  await payload.create({
    collection: "novedades",
    data: {
      titulo: a.title,
      slug: a.slug,
      extracto: a.excerpt,
      categoria: a.category as never,
      portada: await medioPara(a.cover, a.title),
      contenido: (await toLexical(a.blocks)) as never,
      estado: "borrador",
    },
  });
  console.log(`+ creada como borrador: ${a.slug}`);
}

process.exit(0);
