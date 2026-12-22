# Vibecade

Galería de juegos de navegador creados vibecodeando. Hecha con Astro y TypeScript.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # comprueba tipos y genera dist/
```

## Añadir un juego

Cada juego es un archivo JSON con una carátula vertical 3:4 (`cover`) y, opcionalmente, una imagen horizontal (`banner`). Es un archivo en `src/content/games/` (el nombre del archivo es su URL: `/juego/<nombre>/`).
El esquema está en `src/content.config.ts`.

La portada muestra los juegos en una cuadrícula que se filtra con pestañas por categoría, en páginas de 10 filas como mucho (estilos en `src/styles/gallery.css`).

Los juegos de muestra viven en `public/games/` y se cargan en un iframe con sandbox.

## Licencia

El código es [MIT](LICENSE). Las ilustraciones de `public/covers/` y `public/banners/` no: son de
[David Revoy](https://www.davidrevoy.com), con licencia
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortadas de los originales. Son
provisionales, para ver la galería con imágenes reales.

| Juego | Original |
| --- | --- |
| `lluvia-de-pixeles` | [Rain City](https://www.peppercarrot.com/en/viewer/artworks__2022-12-06_Rain-City_by-David-Revoy.html) |
| `parejas` | [Light in the Darkness](https://www.peppercarrot.com/en/viewer/artworks__2024-11-11_Light-in-the-Darkness_by-David-Revoy.html) |
| `reflejo` | [Queen of Fire](https://www.peppercarrot.com/en/viewer/artworks__2023-05-18_Queen-of-Fire_by-David-Revoy.html) |
| `serpentina` | [Vertical cover book four](https://www.peppercarrot.com/en/viewer/artworks__2021-01-25_vertical-cover-book-four_by-David-Revoy.html) |
