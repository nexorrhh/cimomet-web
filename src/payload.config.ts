import path from "path";
import { fileURLToPath } from "url";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  lexicalEditor,
  OrderedListFeature,
  ParagraphFeature,
  UnderlineFeature,
  UnorderedListFeature,
  UploadFeature,
} from "@payloadcms/richtext-lexical";
import { es } from "@payloadcms/translations/languages/es";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Medios } from "./cms/collections/medios";
import { Novedades } from "./cms/collections/novedades";
import { Usuarios } from "./cms/collections/usuarios";

const dirname = path.dirname(fileURLToPath(import.meta.url));

if (!process.env.PAYLOAD_SECRET) {
  throw new Error("Falta PAYLOAD_SECRET (ver .env.example).");
}

/**
 * Panel de administración (Payload CMS) en /admin.
 * Prototipo local: base SQLite en data/ y fotos en media/ (ambas fuera de git).
 * Producción: PostgreSQL + almacenamiento de archivos externo (ver docs/panel-administracion.md).
 */
export default buildConfig({
  admin: {
    user: Usuarios.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " — Panel Cimomet", icons: [{ rel: "icon", type: "image/png", url: "/icon.png" }] },
    dateFormat: "dd/MM/yyyy HH:mm",
    components: {
      graphics: {
        Logo: "/cms/components/logo#Logo",
        Icon: "/cms/components/logo#Icon",
      },
    },
  },
  collections: [Novedades, Medios, Usuarios],
  // Editor simple, con barra fija como en Word: subtítulos, negrita, cursiva, listas, enlaces y fotos.
  editor: lexicalEditor({
    features: () => [
      ParagraphFeature(),
      HeadingFeature({ enabledHeadingSizes: ["h2", "h3"] }),
      BoldFeature(),
      ItalicFeature(),
      UnderlineFeature(),
      UnorderedListFeature(),
      OrderedListFeature(),
      LinkFeature(),
      UploadFeature(),
      FixedToolbarFeature(),
      InlineToolbarFeature(),
    ],
  }),
  i18n: { supportedLanguages: { es }, fallbackLanguage: "es" },
  secret: process.env.PAYLOAD_SECRET,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URL || "file:./data/cimomet.db" },
  }),
  // Sin GraphQL: no se usa y reduce superficie expuesta.
  graphQL: { disable: true },
  upload: { limits: { fileSize: 15 * 1024 * 1024 } },
  sharp,
  telemetry: false,
});
