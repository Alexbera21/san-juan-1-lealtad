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
