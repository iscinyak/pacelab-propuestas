# PaceLab Club, web temporada 2027

Sitio estático de varias páginas: se abre con doble clic y se sube a cualquier hosting tal cual.

## Ver en línea
- Sitio oficial (propuesta 1): https://www.pacelabpanama.com/
- Propuesta 2: https://www.pacelabpanama.com/propuesta-2/
- Comparar propuestas: https://www.pacelabpanama.com/propuestas.html

Publicado con GitHub Pages desde la rama `main` del repositorio `iscinyak/pacelab-propuestas`. Cada `git push` actualiza el sitio en uno o dos minutos. El archivo `CNAME` guarda el dominio: no borrarlo.

## Dominio (Cloudflare, cuenta Castilloharry)
| Registro | Tipo | Valor | Proxy |
|---|---|---|---|
| `www` | CNAME | `iscinyak.github.io` | DNS only (nube gris) |
| `@` (raíz) | A | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | Proxied (nube naranja) |
| `fotos` | CNAME | `iscinyak.github.io` | Proxied (sin cambios) |
| `running` | A | `204.12.245.192` | Proxied (sin cambios, servidor anterior) |

`www` debe quedar en "DNS only" para que GitHub renueve solo su certificado HTTPS. La raíz va con proxy de Cloudflare: Cloudflare pone el certificado de `pacelabpanama.com` y GitHub redirige a `https://www.pacelabpanama.com/` conservando la ruta.

## Dos propuestas
Abrir **`propuestas.html`** para ver las dos opciones lado a lado y entrar a cada una.

| | Propuesta 1 · Claro y luminoso | Propuesta 2 · Ruta 2027, modo noche |
|---|---|---|
| Carpeta | raíz (`index.html`…) | `propuesta-2/` |
| Estilo | Fondo claro con el degradado del calendario | Fondo oscuro deportivo, degradado como luz y acento |
| Tipografía | Saira Condensed + Outfit | Archivo expandida |
| Inicio | Mascotas en el hero, próxima carrera con días que faltan, 3 próximas carreras | Cuenta regresiva en vivo (días, horas, minutos, segundos), la temporada como una ruta de 6 paradas |
| Eventos | Pósters en cuadrícula | Carreras en filas |
| Móvil | Menú desplegable | Barra inferior tipo app |
| Transición entre páginas | Cortina con montañas | Tres franjas con los colores del calendario |

Las dos comparten contenido, datos, ficha animada de cada carrera, formulario de inscripción y portal de fotos. Cuando el cliente elija una, se puede borrar la otra:
- Si elige la 1: borrar la carpeta `propuesta-2/` y `propuestas.html`.
- Si elige la 2: mover el contenido de `propuesta-2/` a la raíz (reemplazando los HTML y `css/`), quitar `data-base="../"` de cada `<html>` y cambiar `../` por nada en las rutas.

## SEO y visibilidad en asistentes de IA (propuesta 1, el sitio público)
- `robots.txt`: permite buscadores y bots de IA (ChatGPT, Claude, Perplexity, Google, Apple) e indica el sitemap.
- `sitemap.xml`: las 4 páginas públicas.
- `llms.txt` y `llms-full.txt`: resumen y ficha completa de PaceLab para asistentes de IA, con datos reales (calendario, distancias, servicios, contacto, fotos, preguntas frecuentes y cuándo recomendar el sitio).
- Datos estructurados (schema.org): organización y sitio en Inicio, las 6 carreras como eventos en Eventos, preguntas frecuentes en Información y migas de pan.
- Lista de carreras en el HTML de Inicio y Eventos para quien lee sin JavaScript (bots de IA); las personas ven las tarjetas.
- Preguntas frecuentes visibles en Información.
- `404.html`, `apple-touch-icon.png` y metaetiquetas de robots. La propuesta 2 y `propuestas.html` están marcadas para no aparecer en buscadores.

**Contenido tomado de los PDF del cliente** ("Propuesta PaceLab 2027" y "Propuesta Hybrid Race"): sede en Chiriquí, descripciones de cada carrera, lugares confirmados (Potrerillos; Salón Don Ramón, Feria de David; Cerro San Cristóbal, David), las 8 estaciones de la Hybrid Race (organizan PaceLab y BlackBox), camisetas y medallas de cada carrera, la medalla rompecabezas y la sección de patrocinio con los contactos comerciales (sin montos). Donde el PDF contradice el calendario 2027 (fecha de Potrerillos, distancia de la Hybrid Race, nombre "Run Color"), manda el calendario.

**Al cambiar fechas o carreras** en `js/datos.js`, actualizar también: `llms.txt`, `llms-full.txt`, las preguntas frecuentes de `informacion.html` y los datos estructurados y listas sin JavaScript de `index.html` y `eventos.html`.

## Páginas (en cada propuesta)
| Archivo | Apartado | Contenido |
|---|---|---|
| `index.html` | Inicio | Próxima carrera, carreras de la temporada, medallas, acceso a fotos |
| `eventos.html` | Eventos | Calendario 2027 completo con filtros por circuito y los 3 circuitos |
| `informacion.html` | Información | Quiénes somos, qué incluye cada carrera, contacto |
| `inscripcion.html` | Inscripción | Formulario de inscripción en 4 pasos |
| fotos.pacelabpanama.com | Fotos | Portal de fotos existente (CNAME). El menú "Fotos" enlaza ahí |

## Archivos compartidos
- `js/datos.js`: **configuración y datos de las carreras** (lo único que hay que editar para el contenido)
- `js/main.js`: lógica de las dos propuestas (transición, tarjetas, filas, ruta, cuenta regresiva, ficha y sus animaciones)
- `js/inscripcion.js`: formulario de inscripción
- `css/styles.css`: estilos de la propuesta 1 · `propuesta-2/css/styles.css`: estilos de la propuesta 2
- `assets/img/`: pósters, mascotas recortadas, medallas, logos y miniaturas de las propuestas
- `og-image.jpg`: vista previa al compartir el link por WhatsApp o redes

## Inscripciones: un link por carrera
La inscripción la hace el panel del cliente (base de corredores + cobro con Yappy). Al crear una carrera en el panel se genera un link con un slug único; ese link se pega en el campo `inscripcion` de esa carrera en `js/datos.js`:

```js
id: 'hybrid-race', ... ,
inscripcion: 'https://…/slug-que-genera-el-panel',
```

- Carrera con link: sus botones "Inscribirme" (tarjeta y ficha) abren ese formulario en una pestaña nueva.
- Carrera sin link (estado actual de todas): su botón muestra "Inscripciones pronto".
- Mientras ninguna carrera tenga link, "Inscríbete" desaparece del menú y del pie. Con al menos una, vuelve y lleva a `inscripcion.html`, que lista las carreras con su botón.

Al abrirlas, actualizar también la frase "abren pronto" en `llms.txt` y `llms-full.txt`.

## Otras carreras (fuera del circuito)
Carreras que PaceLab organiza o cronometra para otros (ej. La Fontana, enero): se agregan en `OTRAS_CARRERAS` al final de `js/datos.js`, con los mismos campos y `circuito: 'otras'` (hay un ejemplo comentado). Mientras alguna no haya pasado, aparece arriba en Eventos como "Próximo evento" (o "Próximos eventos") y la carrera entra en "Próximas carreras" de Inicio y en Inscripción.

## Cómo editar (`js/datos.js`)
- `CONFIG.endpoint`: dónde llegan las inscripciones (por ejemplo un formulario de Formspree). Si está vacío, la inscripción se envía por WhatsApp (si hay número) o por correo a info@pacelabpanama.com.
- `CONFIG.whatsapp`: número con código de país, solo dígitos (ej. `50761234567`).
- `CONFIG.metodosPago`: formas de pago que se ofrecen en el último paso del formulario.
- `CARRERAS`: nombre, fecha (`AAAA-MM-DD`), `hora` de salida (opcional, para la cuenta regresiva de la propuesta 2), circuito, distancias, `precios` (opcional, ej. `{ '5K': 25, '10K': 30 }`), póster, mascota e `info` de la ficha. Al cambiar algo aquí se actualizan las dos propuestas. Las carreras pasadas se marcan solas como "Finalizada" y salen del formulario.

**Textos de ejemplo:** la ficha muestra lorem ipsum hasta recibir la información del cliente. Para completarla, llenar `info` en cada carrera:
```js
info: {
  descripcion: 'Texto de la carrera…',
  lugar: 'Cerro San Cristóbal, David',
  salida: '6:00 a. m.',
  kits: 'Sábado 3 de julio, 10:00 a. m. a 6:00 p. m.',
  incluye: ['Camiseta oficial', 'Medalla finisher', 'Chip de cronometraje'],
}
```
Lo que no se complete sigue mostrando el texto de ejemplo.

## Ficha de cada carrera
Tocar una carrera (tarjeta, fila o parada de la ruta) abre su ficha al centro: póster a la izquierda; a la derecha circuito, cuenta regresiva, fecha, distancias, descripción, lugar, salida, entrega de kits, qué incluye y el botón para inscribirse. La dirección `eventos.html#id-de-la-carrera` abre la ficha directamente (por ejemplo `eventos.html#night-running`).

| Carrera | Animación sobre el póster |
|---|---|
| Potrerillos Trail | Hojas que caen balanceándose |
| Hybrid Race | Chevrones de velocidad que cruzan |
| Night Running | Estrellas que titilan, estrellas fugaces y un destello sobre la linterna del búho |
| Reto Cerro San Cristóbal | Resplandor y rayos que salen del sol del póster, y destellos que suben |
| Splash Color Run | Salpicaduras de pintura que impactan y se desvanecen, cada una con forma y color distintos |
| Carrera Extrema | Las mismas salpicaduras, pero de lodo |

El destello de la linterna y el resplandor del sol están colocados sobre puntos medidos en el arte de cada póster (`PUNTOS` en `js/main.js`). Las salpicaduras evitan el título y la distancia del póster (`avoid` en `SPLATS`). Si se cambia un póster, ajustar esos valores.

## Formulario de inscripción
Pasos: **Carrera** (carrera, distancia, talla) → **Tus datos** (nombre, cédula o pasaporte, fecha de nacimiento, sexo, nacionalidad, correo con confirmación, WhatsApp, equipo) → **Salud** (contacto de emergencia, parentesco, tipo de sangre, condiciones médicas) → **Confirmar** (resumen editable, forma de pago, reglamento, autorización de imagen).
- Si la persona tendrá menos de 18 años el día de la carrera, pide los datos y la autorización del padre, madre o tutor.
- Valida cada campo y muestra el error debajo de él.
- Guarda lo escrito mientras la pestaña está abierta; se borra al enviar.

**Revisar antes de publicar:** el texto del reglamento y descargo de responsabilidad en `inscripcion.html` es una base; reemplazarlo por el reglamento oficial.

## Transiciones y accesibilidad
Las transiciones entre páginas solo aplican a enlaces internos (no a Fotos, Instagram, correo ni WhatsApp). Quien tiene activada la opción de "reducir movimiento" ve un fundido corto y las fichas sin animaciones.

El encabezado y el pie de página están repetidos en cada HTML: si cambia un enlace del menú, hay que cambiarlo en los 4 archivos de la propuesta elegida.
