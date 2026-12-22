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

Los juegos no se alojan ni se incrustan aquí: `playUrl` es la página del autor y se abre en una pestaña nueva. Con `carousel` un juego sale en el carrusel, y con `original` (los del equipo de Vibecade) en la pestaña «Vibecade Originals».

## Licencia

El código es [MIT](LICENSE). Las imágenes de `public/covers/` y `public/banners/` no: son la imagen
que publica cada autor, recortada, o una captura del juego, y pertenecen a sus autores. Las de Cinderbelt son de amoreo140, con licencia
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortadas.
