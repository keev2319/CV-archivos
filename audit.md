# Sesión 11 · css/generated.css

Hice esta práctica con Claude como agente en lugar de opencode: Claude aplicó los cambios y yo revisé cada `git diff` antes de su commit. Las medidas son los valores calculados del navegador (lo que muestra la pestaña Calculado de DevTools), en una pantalla de 1366 px y en una de 390 px.

## Falla 1
- **Principio:** Jerarquía
- **Línea:** css/generated.css, línea 26
- **Qué falla:** `main h2` sube los títulos de sección a 2.25rem (36 px). En celular mi nombre, el `<h1>`, mide 35.2 px, así que un título de sección quedaría más grande que mi nombre.
- **Por qué:** El `<h1>` tiene que mandar y los `<h2>` van un escalón abajo. En mi CV no se notaba en pantalla grande porque `.row > h2` de styles.css es más específica y gana, pero la regla de generated.css rompe la escala.
- **Cómo la corregí:** Cambié 2.25rem por 1.5rem, un escalón abajo del `<h1>`. Medí: `<h1>` 68 px en escritorio y 35.2 px en celular; los `<h2>` de sección, 21.6 px en los dos.

## Falla 2
- **Principio:** Tipografía
- **Línea:** css/generated.css, línea 37
- **Qué falla:** `main p, main li` dejan el interlineado en 1.1. Las listas de Experiencia y Educación medían 18.7 px de line-height con letra de 17 px: los renglones se pegaban.
- **Por qué:** Un texto que se lee de corrido necesita un line-height de 1.4 a 1.6; 1.1 sirve para un título de una línea.
- **Cómo la corregí:** Cambié 1.1 por 1.5. Ahora las listas miden 25.5 px de line-height. Revisé también las familias: solo hay dos, Archivo para títulos y Nunito Sans para el texto.

## Falla 3
- **Principio:** Espacio
- **Línea:** css/generated.css, línea 32
- **Qué falla:** `.row > h2` tiene margin-top de 0 y margin-bottom de 64 px: cada título queda lejos de su propio contenido.
- **Por qué:** Lo que está cerca parece de lo mismo. Un título tiene que quedar más cerca de su contenido que del bloque de arriba, y 64 px es el salto más grande de la página.
- **Cómo la corregí:** Se lo pedí a Claude con este prompt: «En @css/generated.css, la regla `.row > h2` tiene margin-bottom: 64px, que aleja el título de su contenido. Cámbialo a 16px, de la escala de 8 en 8. No cambies ninguna otra regla ni ningún otro archivo.» Su `git diff` cambió un solo renglón (-64px, +16px). En el modelo de caja el margen inferior del `<h2>` ahora mide 16 px.

## Falla 4
- **Principio:** Color
- **Línea:** css/generated.css, línea 21
- **Qué falla:** `.top-bar p` pinta el texto de #A8A29A sobre el fondo #EAE6DC de `.top-bar`: 2.03:1.
- **Por qué:** Es texto chico (14 px), así que necesita 4.5:1 como mínimo.
- **Cómo la corregí:** Le pedí a Claude un color que llegara a 4.5:1 sobre #EAE6DC sin tocar nada más. Propuso #5C564D y lo medí: 5.82:1. Su `git diff` cambió un solo renglón.
## Lo que encontró opencode

No usé opencode: esta revisión se la pedí a Claude sin que cambiara nada, con los cuatro principios del paso 9 (jerarquía, tipografía de 1.4 a 1.6, espacio de 8 en 8 y contraste de 4.5:1). Esto señaló:

- **El texto «En busca de oportunidades laborales» seguía sin contraste.** Aunque corregí la línea 21 de generated.css, en css/styles.css, línea 108, `.top-bar .highlight` pone `color: #ffffff` y es más específica que `.top-bar p`, así que gana: blanco sobre #EAE6DC da 1.25:1. **Tenía razón.** Lo corregí en su propio commit quitando ese color; ahora el texto toma #5C564D y mide 5.82:1.
- **generated.css cambia el padding del header (24px 16px) y de las secciones (24px).** Pasa por encima de los de styles.css, pero los dos valores están en la escala de 8 en 8. Es un cambio de diseño, no una falla de espacio. **No era falla.**
- **Familias tipográficas:** dos, Archivo y Nunito Sans. Cumple.