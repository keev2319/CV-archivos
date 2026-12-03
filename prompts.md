**Modelo:** Claude Opus 5.5 (Claude, de Anthropic). No usé opencode: hice la práctica con Claude como agente, trabajando sobre mi carpeta `cv`.

## AGENTS.md

```markdown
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
```

## Prompt vago

agrega una sección de certificaciones a mi CV

Lo que propuso el plan:
- Una `<section class="row" id="certifications">` con un `<h2>` «Certificaciones», al final de `<main>`, sin decir después de qué sección exactamente.
- Como no le di cursos, iba a llenarla con certificaciones de ejemplo (tipo «CCNA» o «inglés») para que yo las cambiara después; o sea, iba a inventar datos.
- No mencionó el enlace en el `<nav>` ni la regla de CSS para que ocupe todo el ancho, y no dijo cómo poner las fechas.

## Prompt preciso

En @index.html, que ya tiene sus secciones como `<section class="row" id="…">` con su `<h2>` y sus estilos en @css/styles.css (un grid de dos columnas en `main`), agrega una sección de cursos y certificaciones.

Restricciones: va dentro de `<main>`, justo después de `#skills`, como `<section class="row" id="certifications">`, con un `<h2>` que diga «Cursos y certificaciones» y una `<ul>` con tres `<li>`. Cada `<li>` lleva un `<h3>` con el nombre del curso y un `<p>` con quién lo dio y la fecha en un `<time datetime="AAAA-MM">`. Los cursos son estos, no inventes otros:
1. Prompting responsable: maximiza la IA en tu negocio. Santander Open Academy, con contenido de Microsoft y Founderz. Octubre de 2025.
2. Domina la IA con Gemini. Santander Open Academy, con contenido de Google. Abril de 2026.
3. Git a fondo. Arquitectura de la Información, UNITEC Campus Atizapán. Noviembre de 2026.

Agrega también un enlace «Certificaciones» al final de mi `<nav>` que lleve a `#certifications`, y en css/styles.css la regla `#certifications { grid-column: 1 / -1; }`. Clases e id en inglés y kebab-case, texto visible en español, sin estilos en línea. No cambies nada más: ni las otras secciones, ni las reglas de CSS que ya existen, ni js/interactions.js.

Ejemplo de un `<li>`:
`<li><h3>Domina la IA con Gemini</h3><p>Santander Open Academy, con contenido de Google · <time datetime="2026-04">abril de 2026</time></p></li>`

Aceptación: la sección se ve debajo de Habilidades ocupando todo el ancho, el enlace del menú lleva a ella, cada curso tiene su `<time>` con `datetime`, no hay ningún `style="…"` y la galería sigue diciendo «1 de 3».

Lo que hizo: agregó la sección después de `#skills` con los tres cursos tal cual, el enlace al final del `<nav>` y la regla `#certifications` al final de css/styles.css. No tocó js/interactions.js ni las otras secciones. Revisé el cambio contra la lista del curso y cumple.

## Qué cambió

1. Con el prompt vago iba a inventar certificaciones de ejemplo; con el preciso usó mis tres cursos reales, con quién los dio y su fecha.
2. Con el vago no sabía dónde ponerla ni cómo marcar las fechas; con el preciso quedó justo después de `#skills` y cada fecha va en un `<time datetime>`.
3. Con el vago no tocaba el `<nav>` ni el CSS; con el preciso agregó el enlace «Certificaciones» y la regla para que la sección ocupe todo el ancho, sin cambiar nada más.
