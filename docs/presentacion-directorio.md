# Nuevo sitio de Cimomet — panel para publicar novedades

Resumen para el Directorio · 21/12/2026

## Qué se puede hacer hoy (prototipo)

El nuevo sitio incluye un **panel privado** (`/admin`) desde donde personal de Cimomet publica novedades
**sin depender de un programador**:

1. Se entra con usuario y contraseña personales.
2. Se completan tres cosas: **título, foto y texto** (en un editor parecido a Word). Lo demás se completa solo.
3. Se manda a revisión. Un responsable técnico la revisa y la publica.
4. Al publicarla aparece **al instante** en el sitio (portada y sección Novedades) y se avisa a Google mediante
   el mapa del sitio. Si hace falta, se despublica con un clic.

## Controles incluidos

- **Tres roles:** quien escribe no puede publicar solo; publica un revisor; un administrador gestiona los usuarios.
- **No se puede publicar** sin que el revisor confirme que hay permiso para mostrar las fotos.
- **Historial:** queda registrado quién escribió y quién modificó cada nota, y se puede volver a una versión anterior.
- Los borradores **no son visibles** para el público, ni siquiera conociendo la dirección.
- Todo en español. Sin registro público, sin comentarios ni foros (evita spam y riesgos legales).

## Por qué esta solución

- **Sin costo de licencia:** el panel (Payload) es de código abierto.
- **Los datos quedan en una base de Cimomet**, no en la plataforma de un tercero.
- Es parte del mismo sitio: no hay un segundo sistema que mantener.
- Más adelante, el mismo panel puede administrar obras, servicios, certificados y datos de contacto.

## Qué falta para publicarlo

| Tema | Decisión / responsable |
|---|---|
| Hosting del sitio y base de datos | Elegir proveedor y presupuesto mensual (Sistemas + Dirección) |
| Cuenta de dominio, hosting y repositorio a nombre de la empresa | Sistemas |
| Quién escribe, quién revisa y quién publica | Dirección |
| Permisos de fotos y de mención de clientes | Comercial / Dirección |
| Correo para recuperar contraseñas | Sistemas |
| Copias de seguridad | Sistemas |

El detalle técnico para el equipo de sistemas está en `docs/panel-administracion.md`. La guía de qué publicar,
cómo y con qué frecuencia está en `docs/guia-novedades.md`.

## Expectativa realista sobre Google

Publicar seguido **ayuda pero no garantiza posiciones**. Lo que más pesa es que cada nota sea útil y
específica (obras reales, procesos, datos concretos), tener la **ficha de Google Maps** actualizada y conectar
el sitio a **Google Search Console** para medir. Los resultados se ven en meses, no en días.
