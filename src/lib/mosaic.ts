/**
 * Fondo vivo de cuadraditos, con el mismo aspecto que el esqueleto de entrada de FRIENDZZ: una
 * sola cuadrícula, tres grises casi negros y una trama que se enciende y se apaga como un reflejo
 * que fluye despacio. Abajo los cuadrados se van espaciando hasta fundirse con la página.
 *
 * El lienzo tiene un píxel por cuadrado y el CSS lo amplía, así que cuesta muy poco dibujarlo.
 */

/** Lado de cada cuadrado, en píxeles. */
const CELL = 2;
/** Los tres grises de los cuadrados encendidos: algo más oscuros que en FRIENDZZ, para que las
    carátulas destaquen. */
const GRAINS = [0x20, 0x1b, 0x18];
/** Velocidad del reflejo. */
const PACE = 0.35;
/** Imágenes por segundo: con un movimiento tan lento no hacen falta más. */
const FPS = 30;
/** Alto de la franja de abajo en la que se deshace, en píxeles. */
const FADE = 112;
/** Segundos que tarda en aparecer. */
const RISE = 0.8;

const VERTEX = 'attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }';
const MOSAIC = `
  precision highp float;
  uniform float rows;
  uniform float fade;    // cuadrados de la franja de abajo en la que se deshace
  uniform float t;
  uniform float rise;
  uniform vec3 grains;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float smoothed(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
  }
  // Trama ordenada de 4 × 4: a cada cuadrado le toca encenderse a un nivel.
  float dither(vec2 c) {
    vec2 a = mod(c, 2.0), b = mod(floor(c / 2.0), 2.0);
    float fine = mod(2.0 * a.x + 3.0 * a.y, 4.0), coarse = mod(2.0 * b.x + 3.0 * b.y, 4.0);
    return (4.0 * fine + coarse + 0.5) / 16.0;
  }

  void main() {
    vec2 square = vec2(floor(gl_FragCoord.x), rows - 1.0 - floor(gl_FragCoord.y));
    vec2 q = square / ${(900 / CELL).toFixed(1)};
    float flow = smoothed(q * 3.2 + vec2(t * 0.9, -t * 0.5)) * 0.65 + smoothed(q * 7.0 - vec2(t * 0.7, t * 0.4)) * 0.35;
    float hue = smoothed(q * 1.7 + 5.0 + t * 0.35);
    float grain = mix(mix(grains.x, grains.y, smoothstep(0.2, 0.55, hue)), grains.z, smoothstep(0.6, 0.85, hue));

    float level = dither(square);
    float ends = smoothstep(rows - fade, rows, square.y);
    float lit = smoothstep(level - 0.08, level + 0.08, flow * 1.25 - 0.1 - ends * 1.3);
    float alpha = lit * rise;
    gl_FragColor = vec4(vec3(grain) * alpha, alpha);
  }`;

function program(gl: WebGLRenderingContext): WebGLProgram {
  const made = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, MOSAIC],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('No se pudo crear el sombreador');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(made, shader);
  }
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made) ?? 'Sombreador no válido');
  return made;
}

/** Pinta el mosaico en el lienzo mientras esté a la vista. Sin WebGL, el fondo queda liso. */
export function mosaic(canvas: HTMLCanvasElement): void {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const made = program(gl);
  gl.useProgram(made);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(made, 'a');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.uniform3fv(gl.getUniformLocation(made, 'grains'), GRAINS.map((tone) => tone / 255));
  gl.uniform1f(gl.getUniformLocation(made, 'fade'), FADE / CELL);
  const rows = gl.getUniformLocation(made, 'rows');
  const time = gl.getUniformLocation(made, 't');
  const rise = gl.getUniformLocation(made, 'rise');

  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let clock = 0;
  let last = 0;
  let frame = 0;

  const paint = (): void => {
    gl.uniform1f(time, clock * PACE);
    gl.uniform1f(rise, still.matches ? 1 : Math.min(1, clock / RISE));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const tick = (now: number): void => {
    frame = requestAnimationFrame(tick);
    const passed = now - last;
    if (passed < 1000 / FPS - 2) return;
    last = now;
    clock += Math.min(0.1, passed / 1000);
    paint();
  };

  new ResizeObserver(([entry]) => {
    if (!entry || entry.contentRect.width === 0) return;
    canvas.width = Math.ceil(entry.contentRect.width / CELL);
    canvas.height = Math.ceil(entry.contentRect.height / CELL);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(rows, canvas.height);
    paint();
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (!entry?.isIntersecting || still.matches) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }).observe(canvas);
}
