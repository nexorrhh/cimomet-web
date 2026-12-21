# Guía de Novedades — Cimomet S.A.

Para quienes proponen, escriben o aprueban publicaciones en la sección **Novedades** del sitio.
Versión 1 — 21/12/2026.

---

## 1. Para qué sirve publicar

- **Que nos encuentren por lo que hacemos.** Cada publicación es una página nueva que puede aparecer en Google
  cuando alguien busca algo concreto ("galería de embarque", "Data Book de fabricación", "montaje de tanques").
  Diez publicaciones buenas son diez puertas de entrada al sitio, no una.
- **Mostrar que la empresa está activa.** Un comprador que entra y ve obras del último mes confía más que si la
  última novedad es de hace tres años.
- **Dar material al área comercial.** Un caso bien contado se manda por mail o LinkedIn a un cliente potencial.

**Lo que no hace:** publicar seguido no sube el sitio en Google por sí solo. Google premia lo **útil y específico**;
la frecuencia ayuda porque suma páginas útiles y hace que Google pase más seguido a revisar el sitio. Cambiar la
fecha de una nota vieja sin cambiar el contenido está mal visto por Google: no lo hacemos.

---

## 2. Qué publicamos (4 tipos)

| Tipo | Ejemplo | Frecuencia sugerida |
|---|---|---|
| **Caso de obra** | "Galerías de embarque para AGD Timbúes: ingeniería, fabricación y montaje" | 1 por mes |
| **Cómo trabajamos** | "Cómo fabricamos un tanque de almacenaje, paso a paso" | 1 por mes |
| **Pregunta técnica** | "¿Qué incluye un Data Book y quién lo pide?" | Cada 2 meses |
| **Institucional** | Nueva máquina, ampliación de planta, aniversario, capacitación, auditoría DNV aprobada | Cuando pase |

Arrancar con **2 por mes** es suficiente. Mejor dos buenas que ocho flojas. Si un mes no hay material, no se
publica relleno.

**Una buena publicación:**
- Responde algo que un cliente se pregunta de verdad.
- Habla de **una** obra o **un** tema, no de todo.
- Tiene datos reales: toneladas, metros, plazos, normas, materiales (los que se puedan decir).
- Tiene fotos propias, del celular o la cámara de obra, en el archivo original (no capturas de WhatsApp).
- Termina conectando con lo que Cimomet ofrece ("¿Tenés un proyecto similar? Escribinos").

**No publicamos:**
- Obras sin permiso del cliente para mencionarlo o mostrar fotos.
- Planos, precios, datos contractuales, datos personales de empleados o caras identificables sin autorización.
- Afirmaciones sin respaldo ("líderes del país", "la mejor calidad") ni certificaciones que no tenemos.
- Textos copiados de otros sitios o generados con IA sin revisión de alguien que sepa del tema.

---

## 3. Quién hace qué

| Rol | Persona (a definir) | Qué hace |
|---|---|---|
| **Propone** | Cualquiera: obra, taller, ingeniería, calidad | Avisa "esto da para una novedad" y junta fotos y datos. |
| **Redacta** | Responsable de comunicación (o el desarrollador mientras tanto) | Arma el texto con la ficha (punto 5). |
| **Revisa lo técnico** | Ingeniería / jefe de obra / calidad, según el tema | Confirma que cifras, normas y procesos son correctos. |
| **Aprueba y publica** | Dirección o quien ella designe | Da el OK final y confirma permisos del cliente. |

Toda publicación lleva **autor** y **revisor** con nombre real. Google y los clientes valoran saber quién respalda
lo que se dice.

---

## 4. Recorrido de una publicación

```
Idea ──▶ Ficha + fotos ──▶ Borrador ──▶ Revisión técnica ──▶ Aprobación ──▶ Publicada
                                │                │
                                └── correcciones ◀┘
```

1. **Idea:** alguien avisa al redactor.
2. **Ficha + fotos:** se completa la ficha (punto 5) y se juntan 3 a 10 fotos.
3. **Borrador:** el redactor arma el texto. Se puede ver en el sitio de prueba, pero **no es público**.
4. **Revisión técnica:** el revisor corrige datos.
5. **Aprobación:** Dirección aprueba y confirma el permiso del cliente.
6. **Publicada:** aparece en Novedades, en la portada (últimas 3) y en el mapa del sitio que lee Google.

Una publicación se puede **despublicar** en cualquier momento (por ejemplo, si un cliente lo pide): deja de verse
y Google la retira con el tiempo.

---

## 5. Ficha de novedad (copiar y completar)

Se puede completar en un mail, un Word o un mensaje; lo importante es que estén los datos.

```
TÍTULO TENTATIVO:
TIPO: caso de obra / cómo trabajamos / pregunta técnica / institucional

¿QUÉ PASÓ? (2 a 5 líneas, informal está bien)

CLIENTE / INDUSTRIA:                      ¿El cliente autoriza nombrarlo?  SÍ / NO
LUGAR:                                    AÑO / FECHA:
QUÉ HIZO CIMOMET:  ingeniería / fabricación / montaje / calidad (marcar)
DATOS CONCRETOS (los que se puedan decir): toneladas, metros, plazo, materiales, normas, equipos usados
¿ALGO QUE HAYA SIDO DIFÍCIL O DISTINTO? (esto es lo que más interesa al lector)

FOTOS: cantidad ___ · ¿se pueden publicar? SÍ / NO · ¿aparecen personas reconocibles? SÍ / NO
AUTOR (quién firma):
REVISOR TÉCNICO:
SERVICIO RELACIONADO: montaje / calderería y tanques / construcciones metalmecánicas / ingeniería / calidad
```

Mientras no esté el panel de administración, la ficha y las fotos se dejan en `material/novedades/`, en una
carpeta por publicación con el formato `AAAA-MM-tema` (por ejemplo `2027-01-galeria-agd`).

---

## 6. Cómo se carga en el sitio

Desde el **panel de administración** (`/admin`, hoy funcionando en el prototipo local).

**Quien escribe** completa solo tres cosas:

1. Entrar a **Novedades → Crear nuevo**.
2. **Título.**
3. **Foto principal:** elegir una ya cargada o subir una desde la computadora.
4. **Texto:** se escribe como en Word. La barra de arriba sirve para subtítulos, negrita, listas y para agregar
   más fotos.
5. **Guardar.** Cuando esté terminada, cambiar el **Estado** (columna derecha) a **«Lista para revisar»** y guardar.

El resumen, la firma (va el nombre de quien escribe), la dirección de la página y las fechas se completan
solos. Si alguien quiere ajustarlos, están en **«Más opciones»**, plegado al final del formulario.

**Quien revisa y publica:**

1. Abre la novedad, la lee y corrige si hace falta.
2. Marca **«Tenemos permiso para mostrar estas fotos»** (columna derecha).
3. Cambia el estado a **«Publicada»** y guarda. Aparece al instante en el sitio y en el mapa del sitio para Google.
4. Para retirarla: estado **«Archivada»**. Los cambios anteriores quedan en la pestaña **Versiones**.

---

## 7. Lo que más ayuda en Google, además de publicar

En orden de impacto, y **ninguno funciona hasta que el sitio nuevo esté publicado**:

1. **Google Search Console** con cuenta de la empresa: avisa a Google de cada página nueva y muestra con qué
   búsquedas nos encuentran. Sin esto no se puede medir nada.
2. **Perfil de Empresa en Google** (la ficha de Maps): es lo que aparece cuando alguien busca
   "estructuras metálicas Rosario". Cargar fotos, horario, categoría correcta y pedir reseñas a clientes reales.
   Las publicaciones de Novedades se pueden compartir también ahí.
3. **Páginas de servicio completas**: una página clara por cada cosa que fabricamos, con fotos y obras.
4. **Novedades** con la frecuencia de arriba.
5. **Enlaces desde otros sitios**: clientes, cámaras industriales, proveedores, notas de prensa. Una mención de
   un cliente o de una cámara vale más que muchas publicaciones propias.

**Cuándo esperar resultados:** en un sitio de empresa industrial, los primeros cambios en Search Console se ven
en semanas y los resultados sostenidos en meses. Nadie puede garantizar una posición en Google.

---

## Referencias
- Google — Sistemas de clasificación (incluye los de "contenido reciente", que aplican solo a búsquedas donde la
  actualidad importa, como noticias): https://developers.google.com/search/docs/appearance/ranking-systems-guide
- Google — Contenido útil y centrado en las personas (advierte contra cambiar fechas sin cambiar el contenido):
  https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google — Fechas de publicación y actualización:
  https://developers.google.com/search/blog/2019/03/help-google-search-know-best-date-for
