# Plan: Calidad, Novedades y visibilidad en Google (10/12/2026)

## Decisiones tomadas
| Tema | Decisión | Motivo |
|---|---|---|
| Logo ISO | Usar la **marca del organismo certificador** + texto "Certificado ISO 9001:2015". No el logo de ISO. | La organización ISO prohíbe el uso de su logo a empresas certificadas. El certificador define reglas de uso de su marca. |
| Política / manual | Página propia **`/calidad`**, enlazada desde Portada, Empresa, menú y pie. Se publica la **política**; el **manual no**. | Es lo que evalúan compras/ingeniería; una URL propia posiciona búsquedas de "calidad", "ISO 9001", "trazabilidad". El manual es documentación interna. |
| "Foro" | No foro abierto. Se usa **Novedades (blog)**, ya creado en `/conocimiento`. | Un foro público trae spam, moderación y riesgo legal (CLAUDE.md §6). Lo que se busca —publicar avances— es un blog. |
| `/servicios/aseguramiento-de-calidad` | Redirección permanente a `/calidad`. | Evita dos páginas con el mismo contenido. |

## Implementado
- `/calidad`: texto del SGC, 8 etapas de control, tarjeta de certificado y política. Certificado y política se
  muestran **solo cuando se cargan datos reales** (`src/content/quality.ts`). La tarjeta se oculta sola si el
  certificado venció (vigencia recalculada cada pocas horas, no congelada en el build). Probado con datos ficticios
  vencido/vigente.
- "Calidad" en el menú principal; bloque de calidad de portada y empresa enlaza a `/calidad`.
- Datos estructurados `Organization` (nombre, logo, dirección, teléfono, email) en todas las páginas.
- Carpeta `material/` con la lista de lo que falta (no se versiona en git).

## Cómo ayuda Novedades a aparecer en Google (expectativa realista)
Google **no** posiciona por "actualizar seguido" en sí mismo. Posiciona páginas **útiles y específicas** para lo
que alguien busca. Publicar seguido ayuda a que Google rastree el sitio más a menudo y, sobre todo, suma páginas
nuevas que responden búsquedas concretas. No se pueden garantizar posiciones.

Lo que más impacto tiene, en orden:
1. **Search Console + sitemap** (cuenta de Cimomet): indexación y datos reales de búsquedas. Sin esto no se mide nada.
2. **Perfil de Empresa en Google** (Google Business Profile): búsquedas locales "estructuras metálicas Rosario".
3. **Una página por cosa que fabrican**: estructuras metálicas, tanques, pipe racks, galerías de embarque,
   naves industriales, ductos/chimeneas, equipos para minería. Cada una con texto propio, fotos y obras relacionadas.
   (Hoy calderería y metalmecánica comparten texto: hay que redactarlas con producción/ingeniería.)
4. **Casos de estudio** (una obra por mes): cliente/industria, qué hizo Cimomet, magnitudes reales, fotos.
5. **Artículos técnicos** que respondan preguntas de compradores (2 por mes): p. ej. "¿Estructura soldada o
   abulonada?", "Qué incluye un Data Book", "Cómo se planifica el montaje de una galería de embarque".
6. Enlaces internos: cada novedad enlaza al servicio y a la obra; cada servicio muestra sus novedades.

## Proceso editorial
Ver `docs/guia-novedades.md` (tipos de publicación, roles, ficha, recorrido, expectativas en Google).

## Para que Cimomet cargue novedades sin programador (pendiente de decisión)
Requiere el **panel de administración** (etapa 4 de CLAUDE.md): login, editor, subida de fotos, flujo
borrador → revisión → publicado, y actualización automática del sitio y del sitemap al publicar.
Opciones:
- **A. Panel propio con Supabase** (lo previsto en CLAUDE.md): a medida, roles y auditoría; más desarrollo.
- **B. CMS especializado** (p. ej. Sanity, Payload, Strapi, Directus): panel listo más rápido; evaluar costo mensual,
  idioma del panel y dónde quedan los datos.
Mientras tanto: Cimomet manda material a `material/novedades/` y se carga a mano.

## Faltantes
Ver `material/README.md`.
