/**
 * PARCHE TEMPORAL (Payload 3.97.0): `dynamicImport` arma `import('<ruta>')` con
 * comillas simples, y una ruta con apóstrofo (p. ej. "APP's") rompe el código y
 * con eso la creación de tablas. Se reemplaza por un literal escapado.
 *
 * Se aplica solo en `npm install` (postinstall) y es idempotente.
 * Quitar cuando el proyecto esté en una ruta sin apóstrofo o Payload lo corrija.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const file = "node_modules/payload/dist/utilities/dynamicImport.js";
const bug = "return await eval(`import('${importPath}')`);";
const fix = "return await eval(`import(${JSON.stringify(importPath)})`);";

if (existsSync(file)) {
  const src = readFileSync(file, "utf8");
  if (src.includes(bug)) {
    writeFileSync(file, src.replace(bug, fix));
    console.log("[parche] payload dynamicImport: rutas con apóstrofo corregidas.");
  }
}
