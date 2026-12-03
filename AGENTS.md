# CV de Kevin Osvaldo Soto Ortiz

Sitio estático de una sola página: `index.html`, `css/styles.css` y `js/interactions.js`. Sin frameworks ni dependencias.

## Estructura

- `index.html`: `<header>` con foto y `<nav>`; `<main>` con las secciones `#about`, `#projects`, `#experiences`, `#education` y `#skills`; `<footer>` con el contacto.
- Cada sección es un `<section class="row" id="…">` con su `<h2>`.
- `#skills` trae una galería (`#skills-gallery`) que controla `js/interactions.js`.
- `js/interactions.js` también maneja el botón «Más sobre mí» (`#toggle-details`).
- `prompts.md` es la bitácora de prompts de la sesión.

## Reglas
- Clases e id en inglés, en minúsculas y con guiones (kebab-case).
- Todo el texto visible en español.
- HTML semántico: nada de `<div>` donde va una etiqueta con nombre (`<section>`, `<article>`, `<nav>`, `<ul>`/`<li>`, `<figure>`, `<time>`…).
- Nada de estilos en línea (`style="…"`): los estilos van en `css/styles.css`.
- No cambies secciones, textos ni reglas de CSS que no se pidieron.
