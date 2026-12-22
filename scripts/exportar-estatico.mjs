// Genera una versión ESTÁTICA del sitio público para mostrarla en GitHub Pages
// (https://<usuario>.github.io/<repo>/). No incluye el panel /admin ni la API.
//
// Uso:  node scripts/exportar-estatico.mjs            → genera .estatico-gh/out
//       node scripts/exportar-estatico.mjs --publicar → además la sube a la rama gh-pages
//
// Cómo funciona: copia src/ y public/ a .estatico-gh/, quita lo que necesita servidor
// (panel, API, proxy) y compila con `output: "export"` bajo la subcarpeta del repo.
// Las novedades se leen de la base local al compilar: solo aparecen las publicadas.
import { cpSync, rmSync, writeFileSync, readFileSync, readdirSync, copyFileSync, existsSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dir = join(root, ".estatico-gh");
const basePath = process.env.BASE_PATH ?? "/cimomet-web";
const run = (cmd, cwd = dir, env = {}) => execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, ...env } });

rmSync(dir, { recursive: true, force: true });
mkdirSync(dir);
for (const f of ["src", "public", "package.json", "tsconfig.json", "next-env.d.ts", ".env"]) {
  if (existsSync(join(root, f))) cpSync(join(root, f), join(dir, f), { recursive: true });
}
// Lo que requiere servidor no existe en un sitio estático.
// robots y sitemap no aplican: el sitio vive en una subcarpeta de github.io (y no se indexa).
for (const f of ["src/app/(payload)", "src/proxy.ts", "src/app/robots.ts", "src/app/sitemap.ts"]) rmSync(join(dir, f), { recursive: true, force: true });

// La caché de servidor ("use cache") no aplica a un export estático: todo se calcula al compilar.
for (const f of ["src/lib/novedades.ts", "src/lib/certification.ts"]) {
  const p = join(dir, f);
  const code = readFileSync(p, "utf8")
    .replace(/^import \{[^}]*\} from "next\/cache";\r?\n/m, "")
    .replace(/^\s*"use cache";\r?\n/gm, "")
    .replace(/^\s*cache(Life|Tag)\([^)]*\);\r?\n/gm, "");
  writeFileSync(p, code);
}

writeFileSync(
  join(dir, "next.config.ts"),
  `import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  basePath: ${JSON.stringify(basePath)},
  trailingSlash: true,
  experimental: { globalNotFound: true },
  images: { unoptimized: true },
  turbopack: {
    root: ${JSON.stringify(root)},
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default withPayload(config, { devBundleServerPackages: false });
`,
);

run("node " + JSON.stringify(join(root, "node_modules/next/dist/bin/next")) + " build", dir, {
  NEXT_PUBLIC_BASE_PATH: basePath,
  DATABASE_URL: "file:" + join(root, "data/cimomet.db").replace(/\\/g, "/"),
});
// El navegador pide los datos de cada página con nombres "aplanados"
// (p. ej. empresa/__next.X.empresa.__PAGE__.txt) pero el export los guarda en carpetas.
// Se agrega una copia con el nombre aplanado para que la navegación interna sea fluida.
const flatten = (d) => {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (!e.isDirectory()) continue;
    if (/^__next\./.test(e.name)) {
      const walk = (sub, prefix) => {
        for (const f of readdirSync(sub, { withFileTypes: true })) {
          const fp = join(sub, f.name);
          if (f.isDirectory()) walk(fp, `${prefix}.${f.name}`);
          else copyFileSync(fp, join(d, `${prefix}.${f.name}`));
        }
      };
      walk(p, e.name);
    } else flatten(p);
  }
};
flatten(join(dir, "out"));
writeFileSync(join(dir, "out", ".nojekyll"), ""); // GitHub Pages: servir carpetas que empiezan con "_"
console.log("\nListo: " + join(dir, "out"));

if (process.argv.includes("--publicar")) {
  const out = join(dir, "out");
  const remote = execSync("git remote get-url origin", { cwd: root }).toString().trim();
  run("git init -q -b gh-pages", out);
  run("git add -A", out);
  run('git commit -q -m "Versión estática para GitHub Pages"', out);
  run(`git push -f ${JSON.stringify(remote)} gh-pages`, out);
  console.log("Publicado en la rama gh-pages.");
}
