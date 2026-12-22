/** Mueve la pantalla de carga (src/components/Loader.astro). */

/** Lo que tarda como mínimo en contar de 0 a 100, en milisegundos: con todo listo, apenas se nota. */
const COUNT = 600;
/** Lo máximo que se espera, en milisegundos: después se entra aunque falte algo. */
const LIMIT = 10_000;

/**
 * Cuenta hasta 100 siguiendo a `progress` (de 0 a 1), sin retroceder ni ir a saltos, y luego se
 * retira. La promesa se cumple cuando empieza a retirarse.
 */
export function load(loader: HTMLElement, progress: () => number): Promise<void> {
  const percent = loader.querySelector<HTMLElement>('[data-percent]');
  const started = performance.now();
  let last = started;
  let shown = 0;

  return new Promise((resolve) => {
    const step = (now: number): void => {
      const goal = now - started > LIMIT ? 1 : Math.min(1, progress());
      shown = Math.max(shown, Math.min(goal, shown + Math.max(0, now - last) / COUNT));
      last = now;

      const whole = String(Math.floor(shown * 100));
      loader.style.setProperty('--loaded', shown.toFixed(3));
      loader.setAttribute('aria-valuenow', whole);
      if (percent) percent.textContent = whole;

      if (shown < 1) {
        requestAnimationFrame(step);
        return;
      }
      // Un instante para que se llegue a ver el 100.
      setTimeout(() => {
        loader.toggleAttribute('data-done', true);
        setTimeout(() => (loader.hidden = true), 320);
        resolve();
      }, 120);
    };
    requestAnimationFrame(step);
  });
}

/** Progreso real de la página: sus imágenes, sin contar las que esperan a verse, y las fuentes. */
export function pageProgress(): () => number {
  const images = [...document.images].filter((image) => image.loading !== 'lazy');
  let fonts = false;
  let page = document.readyState === 'complete';
  void document.fonts.ready.then(() => (fonts = true));
  window.addEventListener('load', () => (page = true), { once: true });
  // Al terminar la página no queda nada por llegar, tampoco las imágenes que hayan fallado.
  return () =>
    page && fonts ? 1 : (images.filter((image) => image.complete).length + Number(fonts)) / (images.length + 2);
}
