# Panel de administración (Payload CMS) — documentación técnica

Para el equipo de sistemas. Estado al 21/12/2026: **prototipo local funcionando**, no desplegado.

## Qué es

Payload CMS 3.97.0 (código abierto, licencia MIT) instalado **dentro** de la misma aplicación Next.js:

| Ruta | Qué es |
|---|---|
| `/admin` | Panel en español (login, novedades, fotos, usuarios) |
| `/api/*` | API REST de Payload (respeta permisos; GraphQL desactivado) |
| resto | Sitio público, que lee el contenido con la API local de Payload (sin HTTP) |

Por ahora el panel administra solo **Novedades**. Servicios, obras, calidad y datos de contacto siguen en
`src/content/*.ts` y se migran en próximas etapas con el mismo patrón.

## Estructura

```
src/payload.config.ts          configuración (colecciones, idioma, base, imágenes)
src/cms/roles.ts               roles y helpers de permisos
src/cms/collections/           novedades.ts · medios.ts · usuarios.ts
src/cms/revalidate.ts          invalida la caché del sitio al guardar
src/cms/components/logo.tsx    marca de Cimomet en el panel
src/lib/novedades.ts           lectura para el sitio ("use cache" + cacheTag("novedades"))
src/components/rich-content.tsx  render del texto enriquecido (Lexical) con el estilo del sitio
src/app/(sitio)/               sitio público (layout propio)
src/app/(payload)/             panel y API (archivos generados por Payload: no editar)
src/app/global-not-found.tsx   404 global (hay dos layouts raíz)
src/payload-types.ts           tipos generados (npm run cms:types)
scripts/cargar-novedades-iniciales.ts  carga inicial (idempotente)
scripts/probar-permisos.ts     pruebas de permisos y flujo
scripts/parche-payload-rutas.mjs       parche temporal (ver "Problemas conocidos")
data/   base SQLite local (fuera de git)
media/  fotos subidas (fuera de git)
```

## Puesta en marcha local

```bash
npm install                 # aplica también el parche (postinstall)
cp .env.example .env        # completar PAYLOAD_SECRET con una cadena aleatoria larga
npm run cms:seed            # crea tablas y carga las 3 novedades iniciales como borrador
npm run dev                 # http://localhost:3000 — panel en /admin
```

La primera vez, `/admin` pide crear el primer usuario: queda como **administrador**. Desde ahí se crean
los demás usuarios (no hay registro público).

| Comando | Qué hace |
|---|---|
| `npm run cms:types` | Regenera `src/payload-types.ts` (después de cambiar colecciones) |
| `npm run cms:importmap` | Regenera el mapa de componentes del panel |
| `npm run cms:seed` | Carga inicial (no duplica si ya existe) |
| `DATABASE_URL=file:./data/prueba.db npm run cms:test` | Pruebas de permisos sobre una base temporal (borrarla después) |

## Roles y flujo (aplicados en el servidor)

| | Editor | Revisor / publicador | Administrador |
|---|---|---|---|
| Crear y editar borradores | ✓ | ✓ | ✓ |
| Pasar a «En revisión» | ✓ | ✓ | ✓ |
| Publicar, archivar, despublicar | ✗ | ✓ | ✓ |
| Modificar algo ya publicado | ✗ | ✓ | ✓ |
| Marcar «Tenemos permiso para mostrar estas fotos» | ✗ | ✓ | ✓ |
| Borrar | ✗ | ✗ | ✓ |
| Usuarios y roles | Solo su perfil | Solo su perfil | ✓ |

Reglas de publicación (hook `flujoDePublicacion`):
- Formulario mínimo: **título, foto principal y texto**. Lo demás está plegado en «Más opciones».
- Se completan solos si quedan vacíos: **resumen** (comienzo del texto), **autor** (quien la crea),
  **revisor técnico** (quien la publica), **dirección** (a partir del título), **fecha de publicación**.
- Para publicar, el revisor tiene que marcar **«Tenemos permiso para mostrar estas fotos»**.
- La fecha de actualización es manual y solo para cambios importantes.
- Editor de texto reducido: subtítulos (H2/H3), negrita, cursiva, subrayado, listas, enlaces y fotos, con barra fija.
- Se registra quién creó y quién modificó cada novedad, y se guardan hasta 30 versiones anteriores, que se pueden comparar y restaurar.
- El público (y la API sin sesión) **solo ve lo publicado**: los borradores no son accesibles ni por URL ni por API.
- Usuario desactivado: no puede iniciar sesión. 5 intentos fallidos: bloqueo de 15 minutos. La sesión dura 8 horas.

Al guardar, `revalidateTag("novedades", { expire: 0 })` actualiza **al instante** la portada, el listado,
la página de la novedad y el `sitemap.xml`. Las novedades nuevas se generan con el primer pedido de la página.

## Verificado (21/12/2026)

- `lint`, `typecheck` y `build` pasan.
- `cms:test`: 18 pruebas de permisos y flujo pasan (editor no publica ni borra ni cambia su rol; resumen y autor
  automáticos; editor no puede confirmar el permiso de fotos; publicar exige esa confirmación; editor no modifica lo publicado; público solo ve lo publicado y no accede
  a borradores por id; usuario desactivado no entra; historial de versiones).
- En el build de producción, con una copia de la base: publicar → la novedad aparece en la portada, en Novedades,
  en el sitemap y en la API pública (200). Despublicar → 404 y desaparece del sitemap.

## Problemas conocidos y decisiones pendientes

1. **Versión de Node.** Payload 3.97 pide Node `^22.23.5 || ^24.22.3`. La PC de desarrollo tiene 24.16.0:
   el sitio y el panel funcionan, pero el comando `payload` falla con su cargador por defecto (`tsx`). Por eso los
   scripts usan `--use-swc`. **Actualizar Node a la LTS vigente** en todos los equipos y en el hosting.
2. **Ruta con apóstrofo.** El proyecto está en `.../APP's/...`. Payload arma un `import('<ruta>')` con comillas
   simples y el apóstrofo lo rompe: sin el parche no se crean las tablas. `scripts/parche-payload-rutas.mjs` lo
   corrige en cada `npm install`. **Mover el repositorio a una ruta sin apóstrofo y fuera de OneDrive** (la
   sincronización de `node_modules`, `.next` y del archivo SQLite puede bloquear archivos o dañar la base).
   Después de moverlo, el parche se puede quitar.
3. **`npm audit`**: 10 avisos (4 altos) en dependencias internas de Payload (`dompurify`, `esbuild` de
   `@esbuild-kit`, `happy-dom`). No se corrigen sin cambios incompatibles. Revisar antes de producción y al
   actualizar Payload.
4. **Base de datos.** SQLite sirve solo para el prototipo. Producción: **PostgreSQL** (cambiar a
   `@payloadcms/db-postgres`), con **migraciones** versionadas (`payload migrate:create` / `payload migrate`) en
   lugar del `push` automático de desarrollo. El build necesita acceso a la base (prerenderiza la portada).
5. **Fotos.** Hoy se guardan en `media/` con lectura pública. Producción: almacenamiento externo (S3, R2,
   Supabase Storage o Vercel Blob mediante el plugin de storage de Payload). Las fotos con permiso
   «pendiente» deberían ir a un almacenamiento privado (CLAUDE.md §10).
6. **Correo.** Sin adaptador de email: la recuperación de contraseña se imprime en la consola. Configurar SMTP
   corporativo o un proveedor transaccional (coordinar SPF/DKIM con quien administra el correo; no tocar MX).
7. **Vista previa.** En `next dev` los borradores se ven en el sitio con una etiqueta. En producción falta la
   vista previa privada para revisores (Draft Mode de Next + botón «Vista previa» del panel).
8. **`cacheComponents` + panel.** Payload declara soporte inicial (desde 3.81). Funcionó en las pruebas; probar
   el panel completo antes de producción.
9. **MFA** para administradores: no viene incluida; evaluar plugin o SSO.
10. **Backups**: definir copia de la base y de las fotos, prueba de restauración, RPO/RTO (CLAUDE.md §10).
11. **Cambios de estructura en SQLite.** El `push` automático de desarrollo (drizzle-kit) falló al modificar
    tablas existentes: no copia columnas nuevas e intenta recrear índices que ya existen. El 21/12/2026 se
    resolvió a mano (columna agregada con `ALTER TABLE` y varias pasadas de `npm run cms:seed` hasta terminar
    limpio, sin pérdida de datos; copia previa guardada). Otro motivo para usar **PostgreSQL + migraciones**
    desde staging. En el prototipo: antes de cambiar colecciones, copiar `data/cimomet.db`.

## Para producción (checklist)

- [ ] Repositorio en cuenta de la empresa, fuera de OneDrive, Node LTS vigente.
- [ ] Hosting con soporte Next.js (p. ej. Vercel u otro con Node), entornos staging y producción separados.
- [ ] PostgreSQL gestionado + migraciones. Storage externo para fotos.
- [ ] `PAYLOAD_SECRET` distinto por entorno, solo en el servidor.
- [ ] Email transaccional para recuperar contraseñas.
- [ ] Staging protegido con autenticación y `noindex`.
- [ ] Backups y prueba de restauración.
- [ ] Revisión de seguridad (cabeceras, CSP, rate limiting del login, `npm audit`).
- [ ] Vista previa privada para revisores.
