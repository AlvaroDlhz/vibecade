import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TAGS } from './lib/tags';

const games = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/games' }),
  schema: z.object({
    title: z.string().min(1).max(60),
    author: z.string().min(1).max(40),
    authorUrl: z.url().optional(),
    description: z.string().min(1).max(220),
    /** Página del autor donde se juega; se abre en una pestaña nueva. */
    playUrl: z.url({ protocol: /^https$/ }),
    /** Carátula vertical (3:4), como la caja de un juego. */
    cover: z.string().optional(),
    /** Imagen horizontal (16:10) para la ficha; si falta se usa la carátula. */
    banner: z.string().optional(),
    /** Autoría y licencia de las imágenes, cuando hay que citarlas. */
    artCredit: z
      .object({
        title: z.string().min(1),
        author: z.string().min(1),
        url: z.url(),
        license: z.string().min(1),
        licenseUrl: z.url(),
      })
      .optional(),
    tags: z.array(z.enum(TAGS)).min(1).max(4),
    /** Herramientas de IA con las que se hizo. */
    tools: z.array(z.string()).min(1),
    controls: z.string().optional(),
    prompt: z.string().max(400).optional(),
    /** Sale en el carrusel y va primero en la lista. */
    carousel: z.boolean().default(false),
    /** Hecho por el equipo de Vibecade: sale en la pestaña «Vibecade Originals». */
    original: z.boolean().default(false),
    addedAt: z.coerce.date(),
  }),
});

export const collections = { games };
