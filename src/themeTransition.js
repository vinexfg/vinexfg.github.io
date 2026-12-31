/* Troca de tema "líquida" (igual à do NexusCoreERP): o tema novo brota
   do botão como uma mancha orgânica que oscila e cresce até cobrir a tela.

   Usa a View Transitions API: o navegador guarda uma foto da página antiga,
   o tema é trocado e uma clip-path que muda de forma cresce por cima da foto
   nova. Cada quadro é um caminho fechado com o mesmo número de curvas, então
   o navegador interpola entre eles sem solavancos. */

const POINTS = 10;
const FRAMES = 30;
const WOBBLE = 0.24;

const easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Spline Catmull-Rom pelos pontos, escrita como Béziers cúbicas. */
function smoothClosedPath(pts) {
  const n = pts.length;
  const f = v => v.toFixed(1);
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d} Z`;
}

export function blobFrames(x, y, w, h) {
  const far = Math.max(Math.hypot(x, y), Math.hypot(w - x, y), Math.hypot(x, h - y), Math.hypot(w - x, h - y));
  // O menor lobo ainda precisa passar do canto mais distante no último quadro.
  const R = far / (1 - WOBBLE) + 60;
  const phase = Array.from({ length: POINTS }, () => Math.random() * Math.PI * 2);
  const spin = Math.random() * Math.PI * 2;

  const frames = [];
  for (let s = 0; s <= FRAMES; s++) {
    const p = s / FRAMES;
    const r = Math.max(2, R * easeInOut(p));
    const t = p * Math.PI * 2.2;
    const pts = [];
    for (let i = 0; i < POINTS; i++) {
      const a = (i / POINTS) * Math.PI * 2 + spin + p * 0.9;
      const k =
        1 +
        WOBBLE *
          (0.55 * Math.sin(2 * a + phase[i] + t) +
            0.3 * Math.sin(3 * a - t * 1.4 + phase[(i + 3) % POINTS]) +
            0.15 * Math.sin(5 * a + t * 0.7));
      pts.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]);
    }
    frames.push({ clipPath: `path("${smoothClosedPath(pts)}")` });
  }
  return frames;
}

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// No celular, a troca usa só o esmaecimento de cor: a animação com caminho
// (clip-path) por cima de uma foto da página inteira pesa em aparelho fraco.
const prefereFadeSimples = () =>
  window.matchMedia?.('(max-width: 760px), (hover: none), (pointer: coarse)').matches ?? false;

/**
 * Executa `apply` (que precisa atualizar o DOM de forma síncrona) dentro de
 * uma revelação líquida centrada em (x, y). Sem View Transitions, cai num
 * esmaecimento suave de cor.
 */
export function liquidSwitch(x, y, apply) {
  const root = document.documentElement;
  if (!document.startViewTransition || prefersReducedMotion() || prefereFadeSimples()) {
    root.classList.add('theme-fade');
    apply();
    window.setTimeout(() => root.classList.remove('theme-fade'), 600);
    return;
  }

  root.classList.add('liquid-switching');
  const vt = document.startViewTransition(apply);
  vt.ready
    .then(() => {
      root.animate(blobFrames(x, y, window.innerWidth, window.innerHeight), {
        duration: 1150,
        easing: 'linear',
        pseudoElement: '::view-transition-new(root)',
      });
    })
    .catch(() => {});
  vt.finished.finally(() => root.classList.remove('liquid-switching'));
}
