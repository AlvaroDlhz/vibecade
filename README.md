# VibeStation

Galería de juegos de navegador creados vibecodeando. Hecha con Astro y TypeScript.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # comprueba tipos y genera dist/
```

## Añadir un juego

Cada juego es un archivo JSON en `src/content/games/` (el nombre del archivo es su URL: `/juego/<nombre>/`).
El esquema está en `src/content.config.ts`. La página `/enviar/` genera ese archivo a partir de un formulario.

Los juegos de muestra viven en `public/games/` y se cargan en un iframe con sandbox.
