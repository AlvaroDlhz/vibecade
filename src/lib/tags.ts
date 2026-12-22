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

export type Tag = (typeof TAGS)[number];
