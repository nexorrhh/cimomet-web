# CLAUDE.md — Cimomet S.A. | Plataforma institucional y comercial

**Versión 1.0 — 2 de diciembre de 2026**

Este archivo es el contexto maestro del proyecto. Sus requisitos se aplican a toda intervención de desarrollo. Las decisiones propuestas de tecnología y diseño se pueden modificar mediante aprobación del responsable del proyecto. No confundir una propuesta con una capacidad empresarial confirmada.

## 1. Misión y objetivos

Desarrollar una plataforma institucional B2B para Cimomet S.A., empresa metalmecánica de Rosario, Argentina. La portada funcionará como landing comercial y el sitio tendrá páginas profundas, indexables y autoadministrables. Debe transmitir capacidad técnica, trayectoria, cumplimiento, calidad, confianza y experiencia en proyectos industriales complejos.

Objetivos: atraer solicitudes comerciales calificadas; facilitar la evaluación de Cimomet como proveedor industrial; presentar evidencia técnica de sus capacidades; mejorar la visibilidad orgánica en buscadores; permitir que personal autorizado mantenga el sitio sin intervención de programadores. No prometer posiciones de Google ni resultados comerciales garantizados.

Audiencias: responsables de compras, ingeniería, proyectos, mantenimiento, gerencias industriales, contratistas EPC y potenciales empleados. Idioma inicial español de Argentina, con arquitectura preparada para inglés futuro. Redacción técnica, precisa, profesional y sin superlativos no demostrables.

## 2. Fuentes de referencia y límites

- Nueva portada: https://cimomet.ar/nuevo/
- Empresa: https://cimomet.ar/nuevo/la-empresa/
- Galería: https://cimomet.ar/nuevo/obras-realizadas/
- Sitio anterior: https://cimomet.ar/old/index.php
- Galería anterior: https://cimomet.ar/old/index.php/obras-realizadas

La revisión inicial se basó en el contenido público extraído el 02/12/2026; no constituye auditoría visual completa, de rendimiento, de código fuente ni del sistema administrativo. Antes de diseñar, inspeccionar en navegador la referencia a 390, 768 y 1440 px; inventariar logo, colores, fuentes, fotografías, navegación, animaciones y estados interactivos; documentar qué se conserva y qué se cambia. Si no hay acceso de navegador, pedir capturas o archivos al responsable y no afirmar haber inspeccionado el diseño. No copiar código, fuentes, imágenes o recursos sin autorización y derechos correspondientes. No intervenir producción, DNS ni correo sin aprobación explícita.

### Datos publicados a verificar antes del lanzamiento

- Razón social: Cimomet S.A.; ubicación: Biedma 7473, Rosario, Santa Fe, Argentina.
- Teléfonos: +54 341 456 0288 / +54 341 456 0289. Correo: administracion@cimomet.com.ar. Confirmar vigencia y contacto comercial dedicado si existe.
- Trayectoria declarada: más de seis décadas; cuarta generación; 18.000 m² de superficie industrial; portada declara más de 100 proyectos. Validar métricas, definiciones y fecha de actualización.
- La empresa declara un sistema certificado según ISO 9001:2015. Verificar documento vigente, alcance, entidad certificadora, fechas, sedes y autorización para usar logos. No inventar números de certificado ni acreditar productos o normas que no correspondan.
- Áreas publicadas: montaje, aseguramiento de calidad, calderería/equipos especiales/tanques API, construcciones metalmecánicas, petróleo/gas/minería. La calidad será transversal; petróleo/gas/minería se tratará principalmente como industrias. Ingeniería está descrita en la página de empresa y merece una página propia.
- La página de empresa describe ingeniería estructural, de detalle, constructiva y montaje, documentación conforme a obra; producción de estructuras y equipos; inspecciones, trazabilidad, ensayos, metrología y documentación final. Confirmar detalle técnico con responsables.
- La galería indica 215 registros: montaje 45; calderería/equipos/tanques 63; metalmecánica 62; petróleo/gas/minería 45. Son entradas de galería, no 215 obras únicas; varios títulos se repiten. Agrupar únicamente después de verificar identidad de cada proyecto.
- Defectos observados: textos de calderería y metalmecánica prácticamente iguales; petróleo/gas/minería tiene texto de ausencia de descripción; historia repetida; formulario comercial incluye CV. Resolver sin inventar material.

Toda afirmación de alcance, material, normativa, tonelaje, fechas, clientes y resultados debe tener respaldo interno aprobado. Marcar faltantes como pendientes en el entorno privado, no publicar placeholders. Datos públicos no equivalen a autorización para volver a divulgar fotografías, marcas o información contractual.

## 3. Arquitectura de información y navegación

Rutas propuestas (ajustar tras inventariar URLs existentes):

| Ruta | Propósito |
|---|---|
| `/` | Presentación, propuesta de valor, evidencia y conversión |
| `/empresa` | Historia, infraestructura, organización, trayectoria |
| `/servicios` | Capacidades y especialidades |
| `/servicios/[slug]` | Alcance técnico, procesos, aplicaciones, obras relacionadas |
| `/industrias` | Sectores atendidos |
| `/industrias/[slug]` | Necesidades del sector, soluciones, referencias |
| `/obras` | Portfolio con búsqueda y filtros |
| `/obras/[slug]` | Caso técnico individual |
| `/calidad` | SGC, certificación, política y controles |
| `/conocimiento` | Centro técnico y novedades |
| `/conocimiento/[slug]` | Artículo individual |
| `/contacto` | Consultas comerciales |
| `/trabaja-con-nosotros` | Postulaciones separadas |
| `/privacidad` | Política aprobada de datos personales |
| `/admin` | Área privada de administración |

Menú principal: Empresa, Servicios, Industrias, Obras, Calidad, Conocimiento y contacto destacado. Empleo y enlaces secundarios en pie. Menú móvil accesible. Breadcrumbs en páginas internas. Enlaces cruzados entre obras, servicios, industrias y artículos. La navegación principal debe funcionar sin depender de modales.

## 4. Identidad y diseño

Conservar identidad visual corporativa validada (logo, paleta, tipografía y estilo de la referencia); no asumir colores exactos sin inspeccionar archivos. Propuesta: aspecto industrial contemporáneo, composición editorial, contraste alto, tipografía clara, espacios amplios, geometría sobria y fotografías de gran formato. Sin gradientes estridentes, exceso de tarjetas, iconos decorativos, animaciones invasivas, texto de marketing genérico ni imágenes generadas que aparenten ser obras reales.

Crear design tokens, componentes reutilizables y una guía visual. Definir estados hover, focus, error, loading, vacío y éxito. Usar imágenes propias aprobadas, con descripciones alternativas y relación de aspecto consistente. Evitar texto ilegible sobre fotos. Respetar prefers-reduced-motion. Diseñar responsive desde 360 px, sin scroll horizontal. Cumplir WCAG 2.2 AA como objetivo, incluyendo contraste, foco visible, navegación por teclado, etiquetas, estructura semántica y anuncios de estado.

### Portada: orden recomendado

1. Encabezado con marca, menú y CTA de contacto.
2. Hero: fotografía o video real aprobado, H1 con propuesta de valor industrial, texto breve, CTA «Solicitar una cotización» y «Conocer nuestras obras». Ejemplo de copy a validar: «Ingeniería, fabricación y montaje para grandes proyectos industriales».
3. Evidencia: cifras verificadas con fecha de referencia.
4. Capacidades: ingeniería, construcciones metalmecánicas, calderería/equipos/tanques, montaje; ajustar con producción e ingeniería.
5. Industrias: petróleo y gas, minería, agroindustria/puertos, energía, siderurgia y otras verificadas; no crear páginas vacías.
6. Obras destacadas: 3 a 6 casos aprobados, enlace al portfolio.
7. Calidad: certificación vigente, proceso de control y acceso al centro de calidad.
8. Infraestructura y equipo: imágenes reales, capacidades verificadas.
9. Clientes y alianzas: solo con permiso y relación precisa.
10. Últimos contenidos técnicos y novedades.
11. CTA de proyecto y footer con contactos, redes verificadas y privacidad.

## 5. Módulos públicos

### Empresa
Historia y continuidad, cronología validada, planta, ingeniería, producción, calidad, equipo e infraestructura. Mostrar datos medibles cuando estén aprobados. No inferir fecha de fundación de la cifra de trayectoria.

### Servicios e industrias
Cada servicio tendrá definición, alcance incluido/excluido, capacidades, tecnologías, materiales y estándares confirmados, aplicaciones, fotografías, preguntas frecuentes reales, proyectos relacionados y CTA. No presentar calderería como duplicado de estructuras. Distinguir capacidad para fabricar tanques según requisitos de la certificación de un sistema de gestión; no afirmar certificación API sin prueba. Cada industria relacionará necesidades y soluciones verificadas, sin duplicar el texto de servicios.

### Obras y casos de estudio
Migrar fotos y títulos con derechos confirmados. Deduplicar por identidad de proyecto, no solo por nombre: puede haber etapas u órdenes diferentes. Una obra agrupa varias imágenes y admite múltiples servicios e industrias. Crear registros candidatos para, entre otros, manifold YPF–Vaca Muerta, trabajos portuarios AGD, instalaciones de Cemento Avellaneda y proyectos Cargill/COFCO, según catálogo público; aprobar denominación, participación, divulgación y fotos antes de publicar.

Campos: título, slug, resumen, descripción, alcance real, cliente (opcional), ubicación (opcional), año (opcional), servicios, industrias, hitos, magnitudes y normas verificadas opcionales, galería, alt text, derechos de uso, destacado, SEO, estado, autor y revisor. No mostrar campos faltantes. Filtros accesibles, resultados paginados, búsqueda por nombre y categorías. URL única por caso. Evitar indexar combinaciones infinitas de filtros. Vista de galería accesible, sin duplicar fichas por fotografía.

### Calidad
Página dedicada al SGC, política de calidad aprobada, alcance exacto del certificado y prácticas efectivamente implementadas. Mostrar certificado descargable PDF, organismo, fechas y vigencia solo si validados. Controlar reemplazo y vencimiento, con aviso interno; no mostrar como vigente uno vencido. Describir inspección de ingreso, trazabilidad, planes de inspección, ensayos, controles finales y Data Book cuando correspondan. Diferenciar certificación del sistema y requisitos de cada obra. No exponer registros internos, datos de empleados, planos ni información contractual reservada.

### Contacto y empleo
Formulario comercial: nombre, empresa, correo, teléfono opcional, servicio/interés y mensaje; adjuntos técnicos solo tras habilitar almacenamiento privado y controles. No solicitar CV en ese formulario. Formulario laboral independiente con aviso de privacidad y almacenamiento restringido, o enlace a sistema de selección aprobado. Validación servidor y cliente, antispam, rate limiting, confirmación real de recepción, aviso al responsable, estados de error y reintentos; no exponer datos a analytics. Integración de correo configurable, con SPF/DKIM/DMARC coordinados si corresponde. No modificar MX ni correo corporativo.

## 6. Centro de conocimiento y estrategia editorial

Implementar un blog corporativo administrado, no un foro público en la primera versión. Sin comentarios ni registro de visitantes por defecto. Categorías: ingeniería y diseño, fabricación, montaje, calidad y trazabilidad, industrias, casos de estudio, novedades institucionales. Autores y revisores reales, fechas de publicación/actualización, referencias verificables, imágenes propias, artículos relacionados y CTA pertinente.

Campos: título, slug, extracto, contenido en Markdown o editor enriquecido sanitizado, portada, alt, autor, revisor, categoría, etiquetas, relacionados, título SEO, descripción, canonical opcional controlado, estado, fechas de publicación y actualización. Previsualización privada y publicación programada opcional. Flujo: borrador → revisión técnica/comercial → aprobado → publicado → archivado. IA opcional solo para asistencia a la redacción; no publicar automáticamente, ni inventar experiencias o especificaciones.

Cadencia inicial propuesta: dos publicaciones útiles por mes y un caso de estudio por mes, sujeta a recursos. Calidad sobre cantidad. Temas iniciales (validar alcance y demanda): selección de estructuras soldadas/abulonadas; ingeniería de detalle; trazabilidad de materiales; inspección y ensayos; fabricación de tanques según requisitos API aplicables; fabricación de pipe racks; planificación de montaje; casos de proyectos portuarios y de petróleo/gas aprobados. Cada artículo debe responder una pregunta real del cliente, conectar con una capacidad demostrable y ser revisado por un especialista. No replicar artículos de terceros, saturar palabras clave ni publicar masivamente con IA.

## 7. SEO técnico y medición

- HTML semántico y contenido público renderizado en servidor o generado estáticamente. Enlaces `<a href>` rastreables, URLs descriptivas, H1 principal claro y jerarquía coherente.
- Metadatos únicos, títulos y descripciones relevantes, canonicals absolutos coherentes, Open Graph e imágenes sociales; generar a partir del CMS con edición manual.
- `sitemap.xml` dinámico con URLs canónicas públicas y publicadas; `robots.txt` correcto; indexación desactivada en pruebas. Proteger staging con autenticación, no confiar en robots para proteger datos privados. `noindex` en admin, vistas previas y búsquedas internas cuando corresponda.
- Datos estructurados JSON-LD veraces: Organization, BreadcrumbList y Article donde sean aplicables; otros tipos solo si coinciden con contenido visible y documentación vigente. No fabricar reseñas ni estrellas.
- Validar códigos HTTP, páginas 404, enlaces rotos, redirecciones y contenido duplicado. Auditar rutas viejas y nuevas con Search Console y logs disponibles. Mapear redirecciones permanentes 301/308 1:1 a equivalentes relevantes, evitar cadenas y redirecciones masivas a inicio. Conservar dominio principal sujeto a aprobación; no publicar dos copias indexables. No cambiar DNS/MX sin plan de reversión.
- Optimizar imágenes AVIF/WebP, tamaños responsive, dimensiones explícitas y lazy loading bajo el pliegue; no cargar perezosamente el recurso LCP. Minimizar JS y fuentes; usar caché e invalidación tras publicación.
- Metas de experiencia de campo p75: LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1; usar pruebas de laboratorio como diagnóstico, no como sustituto de datos reales. Objetivos, no garantías.
- Configurar Search Console (propiedad de la empresa), verificar sitemap e indexación, GA4 u otra analítica aprobada, y perfil empresarial de Google si corresponde. Medir impresiones, clics orgánicos, CTR, páginas indexadas, consultas relevantes, leads calificados, tasa de conversión y tiempo de respuesta. Registrar eventos de conversión sin enviar PII. Establecer línea base antes del cambio y revisión mensual. Cumplir consentimiento y privacidad aplicables.
- Investigación de palabras clave posterior con datos reales; hipótesis iniciales: construcciones metalmecánicas Rosario/Argentina, fabricación de estructuras metálicas industriales, calderería industrial, ingeniería y montaje industrial, fabricación de tanques API (solo si corresponde). No declarar volumen o ranking no medido. Mapear una intención por página y evitar páginas locales artificiales.
- Guías de referencia: https://developers.google.com/search/docs/fundamentals/seo-starter-guide ; https://developers.google.com/search/docs/crawling-indexing/301-redirects ; https://developers.google.com/search/docs/fundamentals/creating-helpful-content .

## 8. Administración privada (CMS)

El personal autorizado debe poder editar páginas y bloques predefinidos, obras, galerías, servicios, industrias, artículos, certificados, indicadores, datos de contacto, enlaces, SEO y destacados sin modificar código. Interfaz en español, búsquedas, filtros, vista previa responsive, editor con validaciones, historial básico, publicación/despublicación y confirmación de acciones destructivas. Prevenir pérdida de cambios y mantener registro de quién modificó qué. Permitir orden manual de secciones dentro de un esquema controlado; no construir un page builder arbitrario en fase inicial.

Roles sugeridos: administrador (usuarios/configuración), editor (borradores y recursos), revisor/publicador (aprobación y publicación), comercial (consultas autorizadas) y RRHH (postulaciones autorizadas). Aplicar permisos efectivos en servidor y base de datos; ocultar botones no es seguridad. No habilitar registro público. Dashboard de pendientes, certificados próximos a vencer, obras y artículos, consultas y enlaces a analítica. Estadísticas integradas avanzadas, automatización e IA se consideran ampliaciones.

## 9. Arquitectura tecnológica propuesta (no vinculante)

Preferencia inicial: Next.js App Router con TypeScript estricto, Tailwind CSS y componentes accesibles; Supabase PostgreSQL, Auth y Storage; hosting compatible con SSR como Vercel. Alternativa: CMS especializado si simplifica el mantenimiento. Evaluar costos recurrentes, soporte, licencias, backups, residencia/tratamiento de datos, acceso de administradores y restricciones del hosting actual antes de decidir. Usar versiones estables compatibles verificadas con documentación y fijar dependencias/lockfile; no asumir números de versión.

**Decisión aprobada (21/12/2026):** el panel de administración se implementa con **Payload CMS** (código abierto) integrado en la misma aplicación Next.js, en `/admin`. Prototipo local con SQLite; producción con PostgreSQL y almacenamiento externo de archivos. Primera colección migrada: Novedades. Detalle, roles, pruebas y pendientes en `docs/panel-administracion.md`. Hosting y proveedor de base de datos siguen pendientes de decisión.

Separar UI, dominio, repositorios de datos, validadores y servicios. Usar migraciones SQL versionadas, tipos generados y validación de inputs (p. ej. Zod). Secretos solo en servidor, `.env.example` sin valores, CI con lint, typecheck, tests y build. Entornos local, staging y producción con datos y credenciales separados. Evitar usar Supabase service role en cliente. No instalar dependencias innecesarias. Usar revalidación al publicar/despublicar, con estrategia de caché definida.

### Modelo lógico mínimo

| Entidad | Campos/relaciones principales |
|---|---|
| profiles / roles | user_id, rol, activo, permisos |
| site_settings | marca, contacto, métricas, configuración SEO |
| pages / page_sections | slug, bloques tipados, orden, estado, revisión |
| services / industries | slug único, descripción, SEO, estado |
| projects | campos del módulo de obras, destacado, estado |
| project_services / project_industries | relaciones muchos a muchos |
| assets / project_assets | objeto, alt, licencia, privacidad, orden |
| articles / categories | contenido, autor, revisor, fechas, SEO, estado |
| article_relations | servicios, industrias, obras relacionadas |
| certifications | documento, norma, alcance, entidad, vigencia, estado |
| leads | contacto, mensaje, estado, asignación, fechas |
| applications | datos mínimos, CV privado, estado, retención |
| redirects | origen único, destino validado, tipo, estado |
| audit_log / revisions | actor, entidad, acción, fecha, cambios controlados |

Entidades publicables: UUID, slug único por tipo, `draft/review/published/archived`, created_at, updated_at, published_at, created_by, updated_by, revisión. Aplicar restricciones, FK, índices y transacciones. Definir políticas de acceso por tabla y bucket; contenido privado nunca expuesto por API pública. Datos de prueba ficticios claramente separados y nunca publicados.

## 10. Seguridad, privacidad y continuidad

Autenticación individual, MFA para administradores cuando esté disponible, sesiones seguras, mínimo privilegio, RLS de denegación por defecto. Validar y sanitizar contenido contra XSS, consultas parametrizadas, proteger acciones contra CSRF cuando corresponda, configurar CSP y cabeceras de seguridad compatibles. Limitar tamaño/tipo de archivos y verificar contenido real, rechazar ejecutables, analizar adjuntos antes de acceso interno, almacenamiento privado con URLs firmadas de corta duración. No aceptar adjuntos si el control de seguridad no está implementado.

Separar material público y privado; impedir acceso a borradores mediante URLs predecibles. Minimizar datos personales, definir finalidad, retención y eliminación con responsables legales y RRHH; validar normativa argentina aplicable (incluida Ley 25.326) con asesoría competente. No publicar datos personales o imágenes identificables sin base/autorización adecuada. No usar credenciales reales en pruebas ni logs. Backups de base y archivos, prueba de restauración, registro de incidentes y procedimiento de rollback. Definir RPO/RTO y responsables antes de producción. Cuenta de dominio, hosting, repositorio y servicios bajo titularidad/control empresarial, no de una cuenta personal del desarrollador.

## 11. Implementación por etapas y entregables

1. Descubrimiento: revisar web visualmente, inventario de páginas/assets/URLs, auditoría SEO inicial, confirmar identidad y restricciones; documentar datos pendientes.
2. Diseño: sitemap, wireframes responsive, sistema visual, portada y plantillas; aprobación antes de desarrollo integral.
3. MVP público: navegación, empresa, servicios, industrias, calidad, portfolio y contacto, con contenido aprobado y SEO base.
4. CMS: auth/roles, migraciones, editor, media, casos, certificaciones, publicación, auditoría; migrar galería sin confundir fotos con obras.
5. Conocimiento y medición: artículos, interlinking, Search Console, analítica, revisión editorial.
6. QA y lanzamiento: pruebas, redirecciones, backups, revisión seguridad, consentimiento, rendimiento, aprobación y plan de reversión.
7. Evolución: inglés, CRM, integración con LinkedIn, asistentes de redacción y métricas avanzadas, solo con aprobación y APIs autorizadas.

Entregar repositorio, README de instalación/despliegue, `.env.example`, esquema y migraciones, documentación del CMS, matriz de redirecciones, inventario de contenidos y derechos, guía editorial, manual de administración y checklist de salida. No hacer despliegues productivos sin autorización expresa.

## 12. Criterios de aceptación verificables

- [ ] Portada y rutas principales funcionan en escritorio y móvil, teclado y lector de pantalla básico; no hay placeholders ni textos duplicados injustificados.
- [ ] Logo, fotografías, cifras, clientes, certificaciones y contenidos aprobados por responsables.
- [ ] Obras con varias fotos agrupadas, filtros funcionales, enlaces internos y rutas únicas; no se declara un total incorrecto.
- [ ] Un editor crea borrador; revisor lo aprueba; publicador lo publica; aparece en web y sitemap; la despublicación retira acceso público y actualiza caché.
- [ ] Usuario anónimo no accede a admin, borradores, consultas, CV o archivos privados, incluso llamando directamente la API.
- [ ] Certificado vencido no se presenta como vigente; documentos públicos aprobados descargan correctamente.
- [ ] Formularios comercial/laboral separados, validación servidor, antispam, tratamiento de fallos y confirmación de recepción comprobada.
- [ ] Metadatos, canonical, JSON-LD, sitemap, robots y redirecciones correctos; staging no indexable y protegido; páginas inexistentes devuelven 404.
- [ ] Pruebas unitarias de validación/permisos y E2E de navegación, filtros, publicación, roles y contacto; lint, typecheck y build pasan.
- [ ] Auditoría de accesibilidad y rendimiento realizada; desvíos documentados con plan de resolución.
- [ ] Credenciales, backups, restauración, titularidad de cuentas y procedimiento de rollback comprobados.
- [ ] Aprobación del responsable antes de modificar DNS, producción o migrar datos reales.

## 13. Reglas permanentes para el agente de desarrollo

Antes de editar, leer este archivo y documentación existente; inspeccionar estado del repositorio y conservar trabajo ajeno. Para cambios sustanciales, presentar plan, riesgos, decisiones y criterios de aceptación. No reescribir arquitectura, borrar información, hacer migraciones destructivas, publicar contenido, contratar servicios ni cambiar infraestructura sin aprobación. Implementar por incrementos verificables. No inventar datos empresariales. Si falta información bloqueante, usar borradores privados o registrar la consulta; nunca convertir hipótesis en contenido público. Preferir soluciones simples, mantenibles, accesibles y seguras. Verificar con pruebas reales; no afirmar éxito sin evidencia. Documentar decisiones y limitaciones, mantener este archivo actualizado cuando el responsable apruebe cambios de alcance. Utilizar `docs/` para especificaciones extensas cuando crezca el proyecto.

## 14. Pendientes de validación con Cimomet

Logo vectorial y manual de marca; archivos originales de fotos y permiso de publicación; historial y cifras; listado único de obras y autorización de clientes; capacidades por especialidad; certificado vigente y política de calidad; contacto comercial y circuito de leads; proceso de empleo; redes oficiales; dominio/hosting/CMS existentes y accesos autorizados; derechos de reutilización; cuentas de Search Console/Analytics; responsables editoriales, presupuesto, calendario y política de privacidad. No bloquear prototipos locales por estos pendientes, pero sí bloquear publicación de afirmaciones o datos no aprobados.
