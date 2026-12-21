# Cimomet S.A. — sitio institucional (prototipo)

Prototipo local. **No desplegar ni indexar**. Contexto y reglas del proyecto: [CLAUDE.md](CLAUDE.md).
Relevamiento del sitio actual y decisiones: [docs/descubrimiento.md](docs/descubrimiento.md).

## Requisitos
Node.js LTS vigente (Payload pide `^22.23.5 || ^24.22.3`) y npm. Ver problemas conocidos en
[docs/panel-administracion.md](docs/panel-administracion.md).

## Comandos
```bash
npm install
cp .env.example .env   # completar PAYLOAD_SECRET
npm run cms:seed       # crea la base local y carga las novedades iniciales (borradores)
npm run dev        # http://localhost:3000 — muestra marcas "Pendiente"; panel en /admin
npm run lint
npm run typecheck  # genera tipos de rutas y corre tsc
npm run build && npm start
```

## Estructura
- `src/app/(sitio)/` — rutas públicas: `/`, `/empresa`, `/servicios`, `/servicios/[slug]`, `/obras`, `/calidad`,
  `/conocimiento`, `/conocimiento/[slug]`, `/trabaja-con-nosotros`, `/contacto`. `template.tsx` = fundido entre páginas.
- `src/app/(payload)/` + `src/payload.config.ts` + `src/cms/` — panel de administración (Payload CMS) en `/admin`.
  Documentación: [docs/panel-administracion.md](docs/panel-administracion.md).
- `src/components/` — header fijo, menú móvil, footer, galería de obras, carrusel de destacadas, calidad, `Photo`, `Pending`.
- `public/obras/` — 215 fotos migradas (`scripts/migrar-galeria.py`). `public/logo-cimomet.png` — logo actual.
- Novedades: se cargan desde el panel (`/admin`). Guía editorial: [docs/guia-novedades.md](docs/guia-novedades.md).
- `src/content/` — contenido temporal (reemplazable por CMS). `verified: false` = falta validar con Cimomet.
- `src/proxy.ts` — 404 HTTP real para slugs inexistentes o novedades no publicadas.

## Variables de entorno
- `NEXT_PUBLIC_SITE_URL` — URL canónica (por defecto `http://localhost:3000`).
- `PAYLOAD_SECRET` — clave del panel (obligatoria, aleatoria, distinta por entorno).
- `DATABASE_URL` — base del panel (local: `file:./data/cimomet.db`).
