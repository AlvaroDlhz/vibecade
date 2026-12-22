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
    /** Ruta local (/games/...) o URL https del juego. */
    playUrl: z.string().regex(/^(\/|https:\/\/)/, 'Debe ser una ruta local o una URL https'),
    /** Carátula vertical (3:4), como la caja de un juego. */
    cover: z.string().optional(),
    /** Imagen horizontal (16:10) para el destacado y el reproductor; si falta se usa la carátula. */
    banner: z.string().optional(),
    /** Autoría de la ilustración de portada y banner, si no es del propio juego. */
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
    addedAt: z.coerce.date(),
  }),
});

export const collections = { games };
