# Página web · Cofradía San Juan 1 Lealtad

## Cómo abrirla en Visual Studio Code
1. Descomprime el .zip y abre la carpeta `san-juan-1-lealtad` en VS Code (Archivo › Abrir carpeta).
2. Instala la extensión **Live Server** (de Ritwick Dey).
3. Clic derecho en `index.html` › **Open with Live Server**. Se abrirá en tu navegador.

## Archivos
- `index.html` — el contenido de la página (textos, secciones).
- `css/estilos.css` — colores, letras y efectos.
- `js/main.js` — pestañas del programa y flechas de la galería.
- `img/` — escudo y fotos. Para cambiar una foto, reemplaza el archivo con el mismo nombre.

## Cómo agregar fotos a la galería
1. Copia la foto en la carpeta `img/` (por ejemplo `img/mi-foto.jpg`).
2. En `index.html` busca `id="gal-fuente"` y copia una de las líneas `<figure>…</figure>`.
3. Cambia el nombre de la imagen, la descripción (`alt`) y el texto de la leyenda (`figcaption`).
Las franjas se arman solas: con 10 fotos o más, se reparten entre las dos filas.

## Lo que falta completar
- **Reseñas:** los 3 testimonios actuales son de EJEMPLO. Cámbialos por testimonios reales (con permiso de quien los dice) antes de publicar. Búscalos en index.html bajo `<!-- RESEÑAS -->`

## Colores principales
- Verde oscuro: `#06231A` · Verde brillante: `#2FBF71`
- Morado: `#2A0F45` · Dorado: `#D6B25E` / `#F1D78A`

## Publicarla gratis
Puedes subir la carpeta a Netlify Drop (arrastrar y soltar), GitHub Pages o Vercel.

Nota: tres fotos son de la Municipalidad Provincial de Huánuco (llevan su crédito). Confirma el permiso o cámbialas por fotos propias antes de publicar.

## Idiomas (Español, English, Italiano, 中文, Quechua)

- El botón del idioma está arriba a la derecha (junto a "Únete" o al botón ☰ en celular). La web recuerda el idioma elegido.
- Todas las traducciones están en `js/idiomas.js`, una línea por texto: `'texto en español': ['English', '中文', 'Quechua']`. El italiano está en una lista aparte (`IT`), en el mismo archivo.
- **Si cambias un texto en español en `index.html`, cambia también su línea en `js/idiomas.js`** (con el texto nuevo exacto). Si no, ese texto se quedará en español en los otros idiomas.
- El mensaje de WhatsApp siempre se envía en español, porque lo lee el representante legal.
- Antes de publicar, pide que una persona que hable quechua (de preferencia de Huánuco) y otra que hable chino revisen las traducciones.

## Cuenta regresiva

- La fecha de la víspera está en `js/main.js` (busca `const VISPERA`), en hora de Perú: `2027-01-07T16:00:00-05:00`. `FIN_FIESTA` marca cuándo termina la fiesta.
- El texto con la fecha ("Jueves 7 de enero · 4:00 p. m. · Huánuco") está en `index.html` y su traducción en `js/idiomas.js`. Si cambias la fecha, cambia los tres.
- Cuando llega la víspera, el reloj se cambia solo por "¡La fiesta ya empezó!", y al terminar la fiesta por un mensaje de agradecimiento.

## PDF del programa

- Los PDF (uno por idioma) están en la carpeta `pdf/`. El botón "Descargar el programa" da el del idioma que la persona está viendo.
- Se crean desde la propia página: si cambias el programa en `index.html`, vuelve a crearlos. Para eso, sirve la web en `http://127.0.0.1:5500` y ejecuta `node herramientas/generar-pdf.js` (necesita Playwright y Google Chrome).
- El programa vigente es el **2027** (`pdf/programa-2027-…pdf`, 4 páginas: un día por página, cada una con su foto de fondo; las fotos se eligen en `FOTOS` dentro de `herramientas/generar-pdf.js`). Para otro año, cambia `ANIO` en `herramientas/generar-pdf.js` y el nombre de los archivos en `index.html` y `js/idiomas.js`.

## Efectos

- **Intro del escudo**: sale solo la primera vez que alguien abre la página en cada visita. No aparece si la persona tiene activado "reducir movimiento" en su celular o computadora.
- **Barra dorada de carga** arriba, **esqueletos con brillo** mientras cargan las fotos y el mapa, **aurora** en la portada, **manchas de color** en Reseñas, **rejilla de puntos** en la cuenta regresiva (reaccionan al mouse o al dedo), **pie "bordado"** (tramado de dos colores) y **grano de película** suave en toda la página (`img/grano.png`).
- Todos los efectos se detienen si la persona tiene activado "reducir movimiento".

## Tarjetas de personajes

- Al tocar una tarjeta en "Cada personaje tiene su lugar", se voltea y muestra la descripción completa (`.pj-dorso` en `index.html`). Para cambiar una descripción, edita ese texto y su línea en `js/idiomas.js` (traducciones) y en la lista `IT` (italiano).

## Invitaciones

La sección **Invitaciones** (`#invitacion`) permite a cualquier integrante armar una invitación y descargarla como imagen (JPG de 1080 × 1720) para enviarla por WhatsApp. En celulares que lo permiten, también aparece el botón **Compartir**.

- Se elige a quién se invita, quién invita y su personaje, un mensaje (3 listos o uno propio), el diseño (Morado real, Esmeralda o Marfil y oro) y la foto.
- La invitación se dibuja en el navegador (`<canvas>`), en `js/main.js` (bloque "Invitaciones"). Nada se envía a ningún servidor.
- Los colores de cada diseño están en `TEMAS`, y las fotos (con su punto de recorte) en `FOTOS`.
- La fecha y el lugar de la invitación se traducen con las claves `'Fiesta del Niño Jesús · 2027'`, `'Víspera: jueves 7 de enero · 4:00 p. m.'` y la de la dirección en `js/idiomas.js`. Cámbialas allí cada año.

## Fondos vivos

Cada sección tiene su propio fondo animado, para que se distingan entre sí. Solo se mueven cuando se ven en pantalla, reaccionan al mouse o al dedo y se quedan quietos si el teléfono tiene activado "reducir movimiento".

| Sección | Fondo |
|---|---|
| Portada | aurora |
| Cuenta regresiva | rejilla de puntos |
| Cifras | brillo dorado que recorre la franja |
| Historia (`data-fondo="hilos"`) | hilos dorados que ondulan como un bordado |
| Cofradía (`data-fondo="constelacion"`) | constelación de puntos dorados |
| Programa (`data-fondo="luciernagas"`) | luciérnagas verdes y doradas que suben |
| Galería | focos de luz que giran despacio |
| Invitaciones (`data-fondo="destellos"`) | destellos dorados, sobre fondo morado |
| Reseñas | manchas de color que se mueven |
| Dónde ensayamos (`data-fondo="ondas"`) | ondas que salen desde el mapa |

Los efectos con `data-fondo` están en `js/main.js`, en el bloque "Fondos vivos".

## Programa 2027 y ubicaciones

El programa (sección `#programa`) tiene 4 días, del 7 al 10 de enero de 2027. Cada día muestra a sus mayordomos. Las actividades que tienen dirección llevan un botón **Ver mapa**, que abre la búsqueda en Google Maps (`https://www.google.com/maps/search/?api=1&query=…`).

- Para cambiar una dirección, edita el `href` y el texto del enlace `.act-lugar` de esa actividad en `index.html`.
- Si cambias un texto del programa, cambia también su traducción en `js/idiomas.js` y vuelve a generar los PDF.

## Cuenta regresiva durante la fiesta

- **Antes de la víspera** (jueves 7 de enero de 2027, 4:00 p. m., hora de Perú): muestra días, horas, minutos y segundos.
- **Programa marcado según la hora (del 7 al 10 de enero, hora de Perú):** la actividad que está ocurriendo se ilumina con el círculo dorado latiendo y la etiqueta "En curso". Las que ya pasaron quedan más apagadas, con un ✓ verde y la etiqueta "Ya pasó". Cada actividad dura hasta que empieza la siguiente; la última de cada día, 3 horas, y la última de la fiesta, hasta `FIN_FIESTA`. Antes y después de la fiesta no se marca nada.
- **Del 7 al 10 de enero:** el reloj se cambia por "¡La fiesta ya empezó!" y la **próxima actividad** del programa, con hora, nombre y botón de mapa. Si ya terminaron las actividades del día, muestra la primera de mañana. La pestaña del programa se abre sola en el día de hoy.
- **Después de la gran despedida** (desde el lunes 11 a las 2:00 a. m.): muestra un mensaje de agradecimiento.

Las fechas están en `js/main.js`: `VISPERA`, `FIN_FIESTA` y `DIAS_FIESTA` (una fecha por pestaña del programa). Siempre se calcula con la hora de Perú, aunque el celular esté en otra zona horaria.

## Música de negritos

- Al entrar a la página, la música suena de fondo sola, entra suave y queda en volumen bajo (40 %). Muchos navegadores, sobre todo en celulares, no dejan sonar audio hasta que la persona toque algo. En ese caso empieza con el primer toque o tecla en cualquier parte de la página.
- Abajo a la derecha hay un botón pequeño para pausarla. Si la persona la pausa, no vuelve a sonar sola durante esa visita.
- La canción está en `audio/negritos.mp3`: "La Danza de los Negritos" en guitarra, de Wild Richard, usada con permiso. Le quitamos los primeros 21 segundos y suena en bucle. Para cambiarla, reemplaza ese archivo por otro con el mismo nombre. El resto de archivos de `audio/` no se suben (ver `.gitignore`).
- Si el archivo no está, el botón no aparece.
- Se pausa al cambiar de pestaña y vuelve al regresar.

## Auspiciadores y orquesta

- Al final del programa hay una tarjeta discreta con la imagen de los **auspiciadores oficiales 2027**. Al tocarla se abre en grande en el visor, sin flechas. Para cambiarla, reemplaza `img/auspiciadores-2027.jpg` (la grande) y `img/auspiciadores-2027-chica.jpg` (la miniatura, de unos 430 px de ancho).
- La orquesta de la despedida aparece como una etiqueta morada (`.act-orquesta`) debajo de la actividad de las 23:00 del domingo. El PDF también la muestra.
- En la invitación, la foto va en un medallón redondo con rayos dorados, como una custodia.

