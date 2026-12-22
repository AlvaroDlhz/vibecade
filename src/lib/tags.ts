export const TAGS = [
  'arcade',
  'puzzle',
  'acción',
  'plataformas',
  'estrategia',
  'casual',
  'reflejos',
  'experimental',
  // Juegos malos hechos con IA, y a mucha honra.
  'slop',
] as const;

/** Pestaña de los juegos del equipo de Vibecade (`original`); no es una categoría. */
export const ORIGINALS = 'originales';

export type Tag = (typeof TAGS)[number];
