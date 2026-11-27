export const TAGS = [
  'arcade',
  'puzzle',
  'acción',
  'plataformas',
  'estrategia',
  'casual',
  'reflejos',
  'experimental',
] as const;

export type Tag = (typeof TAGS)[number];
