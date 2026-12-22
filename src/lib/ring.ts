/**
 * Geometría del carrusel de portada. Las carátulas se colocan a lo largo de una curva: pequeñas
 * en el centro y cada vez más grandes hacia los lados, inclinadas como en un anillo visto desde
 * dentro. Una perspectiva real las estiraría a lo ancho en los extremos; aquí el ancho entre la
 * altura media de cada carátula es siempre el mismo.
 *
 * Las medidas van en unidades de --p, la variable CSS que da el tamaño del carrusel.
 */

/** Ancho entre alto de una carátula. */
const RATIO = 3 / 4;
/** Alto de la carátula central, y alto al que se dibujan todas antes de reducirlas. */
const CENTER_HEIGHT = 0.44;
export const PANEL_HEIGHT = 0.97;
/** Hueco entre carátulas, en proporción a su ancho. */
const GAP = 0.2;
const DEPTH = PANEL_HEIGHT * RATIO * 1.5;
const RATE = RATIO * (1 + GAP) * CENTER_HEIGHT;

const heightAt = (x: number): number => CENTER_HEIGHT * Math.hypot(1, x);

/** Transformación de la carátula situada a `slot` puestos del centro (admite decimales). */
export function panelTransform(slot: number): string {
  const x = Math.sinh(RATE * slot);
  const height = heightAt(x);
  const width = height * RATIO;

  // Inclinación: los dos lados siguen la curva, así que el exterior es más alto que el interior.
  const inner = heightAt(x - width / 2);
  const outer = heightAt(x + width / 2);
  const slant = (outer - inner) / (outer + inner);
  const tilt = Math.atan((2 * slant * DEPTH) / (PANEL_HEIGHT * RATIO));

  // La inclinación agranda y desplaza un poco la carátula: se compensa para que mida lo previsto.
  const scale = (height / PANEL_HEIGHT) * (1 - slant ** 2);
  const shift = (width * slant) / 2;

  return [
    `translateX(calc(var(--p) * ${(x - shift).toFixed(5)}))`,
    `scale(${scale.toFixed(5)})`,
    `perspective(calc(var(--p) * ${DEPTH.toFixed(5)}))`,
    `rotateY(${(-tilt).toFixed(5)}rad)`,
    `scaleX(${(1 / Math.cos(tilt)).toFixed(5)})`,
  ].join(' ');
}
