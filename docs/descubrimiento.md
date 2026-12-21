# Descubrimiento — sitio de referencia (relevado 02/12/2026)

Alcance: lectura del HTML y CSS públicos de https://cimomet.ar/nuevo/ (portada, empresa, obras).
No es una auditoría visual completa: **no** se inspeccionó en navegador a 390/768/1440 px,
ni el panel de administración, ni el rendimiento. Pedir capturas al responsable para cerrar este punto.

## Plataforma actual
- WordPress 7.1.5 + Elementor 4.4.2 + WooCommerce 11.3.1, tema **Woodmart** (child theme), caché LiteSpeed.
- El HTML incluye restos de plantilla de tienda (Shop, Wishlist, Cart, "Woman Dress", "Purchase Theme").
  WooCommerce no tiene uso para Cimomet.

## Identidad visual observada
| Elemento | Valor | Origen |
|---|---|---|
| Rojo de marca | `#E30027` | Medición de píxeles en `logo-nuevo-web.png` (isotipo) |
| Gris acero | `rgb(149,174,188)` / `#95AEBC` | Fondo del slider de portada |
| Tipografía | Manrope (pesos 100–300 en títulos del slider) | CSS inline de Elementor |
| Logo | PNG 425×53, isotipo rojo + texto blanco (versión fondo oscuro) | `/wp-content/uploads/2026/11/logo-nuevo-web.png` |

Ningún recurso (logo, fotos, iconos) se copió al proyecto. El prototipo usa un logotipo tipográfico provisorio
y espacios reservados de foto. **Pendiente:** logo vectorial, manual de marca y derechos de las fotos.

## Estructura de la portada actual
1. Barra superior: teléfono, email, dirección.
2. Menú: Home · Productos (5 áreas) · La Empresa · Obras Realizadas · Contacto (`#contacto`).
3. Slider de 2 diapositivas: "La Empresa" (fondo `la-empresa.jpg`) y "Obras Realizadas" (`servicios.jpg`).
4. Servicios 01–05 con panel modal de detalle.
5. "La implementación de las más modernas tecnologías" + cifras: 60+ años, 4ta generación, 18000 m², 100+ proyectos.
6. Video de YouTube (`jIB5-je4-sI`).
7. Contacto: "Hablemos de tu próximo proyecto." + formulario en panel + datos de contacto.
8. Pie con crédito de desarrollo.

## Correspondencia de rutas (base para matriz de redirecciones 301)
| Actual | Nueva (prototipo) |
|---|---|
| `/nuevo/` | `/` |
| `/nuevo/la-empresa/` | `/empresa` |
| `/nuevo/obras-realizadas/` | `/obras` |
| `/nuevo/area-de-montaje/` | `/servicios/montaje` |
| `/nuevo/aseguramiento-de-calidad/` | `/servicios/aseguramiento-de-calidad` → futuro `/calidad` |
| `/nuevo/calderia-equipos-especiales-tanques-api/` | `/servicios/calderia-equipos-especiales-tanques` |
| `/nuevo/construcciones-metalmecanicas/` | `/servicios/construcciones-metalmecanicas` |
| `/nuevo/petroleo-gas-mineria/` | futuro `/industrias/...` (sin contenido hoy) |
| `/old/...` | Pendiente: inventariar con Search Console / logs |

## Defectos detectados en el sitio actual
- Calderería y Construcciones Metalmecánicas comparten casi el mismo texto de detalle.
- Petróleo/Gas/Minería sin descripción (el sitio muestra un texto que lo declara).
- Página Empresa repite dos párrafos textualmente (eliminados en el prototipo).
- Formulario comercial pide currículum (prohibido por CLAUDE.md §5; no se replicó).
- Error tipográfico "manipuls" (corregido a "manipuladores").
- Menú y enlaces de plantilla WooCommerce visibles en el HTML.
- Iconos con alt de plantilla ("alternative-energy-phone-icon").
- Galería: 215 fotos (45/63/62/45), con títulos repetidos; no son 215 obras.

## Decisiones del prototipo (revisables)
- Stack: Next.js 16.4 (App Router, Cache Components) + TypeScript estricto + Tailwind 4, según CLAUDE.md §9.
- Contenido en `src/content/*.ts` como fuente temporal; se migrará al CMS (etapa 4).
- Slider reemplazado por hero estático con dos accesos (accesibilidad).
- Video de YouTube omitido hasta definir consentimiento.
- Contacto: datos directos + `mailto`. El formulario real se implementa con validación en servidor y antispam.
- Marcas "Pendiente" visibles solo en `next dev`; no se renderizan en build de producción.
- Indexación bloqueada (`robots.txt` disallow + meta noindex).
- `src/proxy.ts` devuelve 404 HTTP real para slugs de servicio inexistentes (con Cache Components,
  `notFound()` en la página responde 200 + noindex).

## Iteración 2 (02/12/2026) — recursos, movimiento y secciones nuevas
Aprobado por el usuario (personal de Cimomet): usar logo y fotos del sitio propio en el prototipo local.

- **Logo:** `public/logo-cimomet.png` (copia de `logoweb1.png`, 414×53, texto blanco). Falta SVG oficial y versión para fondo claro.
- **Fotos:** las 215 de la galería, migradas con `scripts/migrar-galeria.py` → `public/obras/*.webp`
  (máx. 1600 px, calidad 72; 18 MB en total) + manifiesto `src/content/data/gallery.json`.
  `next/image` las sirve en AVIF/WebP por tamaño de pantalla (foto principal ≈ 61 KB en AVIF).
- **Obras:** las fotos se agrupan por título normalizado (215 fotos → 103 obras candidatas). Filtros, búsqueda,
  carga progresiva de a 18 y visor accesible (`<dialog>`, teclado, enlace directo `?obra=`).
- **Movimiento:** animaciones CSS ligadas al scroll (aparición con fundido, parallax en la foto principal, barra de progreso,
  header que se vuelve sólido), sin JavaScript. Transición con fundido entre páginas con React `<ViewTransition>`
  (`src/app/template.tsx`). Todo se desactiva con `prefers-reduced-motion`. En navegadores sin soporte
  (p. ej. Firefox para scroll-driven) el contenido aparece sin animación.
- **Header fijo** con teléfono, email, dirección y enlace "Trabajá con nosotros" siempre visibles.
- **Nuevas páginas:** `/trabaja-con-nosotros` (envío de CV por correo, provisorio) y `/conocimiento` (Novedades) con artículos.
- **Calidad:** sección "La calidad no se inspecciona al final" con las 8 etapas, en portada y en Empresa (`/empresa#calidad`).

### Blog / Novedades
- Contenido temporal en `src/content/articles.ts` con flujo de estados `draft → review → published → archived`.
- Solo los `published` llegan a producción (lista, sitemap con `lastModified`, JSON-LD `Article`). Los borradores se ven en `next dev`.
- Los 3 borradores actuales reutilizan únicamente texto ya publicado por Cimomet; faltan autor, revisor, fecha y aprobaciones.
- La carga desde un panel sin programar requiere el CMS (etapa 4 de CLAUDE.md).

### Textos nuevos a aprobar
"Ingeniería que se construye." · "Cuatro generaciones de industria." · "De la ingeniería al montaje final." ·
"Proyectos que hablan por nosotros" · "La calidad no se inspecciona al final." · "Construí con nosotros." ·
títulos cortos de obras destacadas. Son propuestas de redacción, no datos.

## Verificación pendiente
- Permisos de publicación de cada foto (muchas muestran instalaciones de clientes) y de los nombres de clientes.
- Selección de obras destacadas y agrupación foto → obra.
- Pie con "Sistema de gestión ISO 9001:2015": validar certificado vigente antes de publicar.
- Revisión a 360/390 px en dispositivo o navegador real: Edge headless no baja de ~500 px de ancho.
  A 500 px no hay desborde.
