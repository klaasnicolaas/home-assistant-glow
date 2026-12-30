/**
 * One clock for the whole page.
 *
 * A simulated household draws power. Each time it has used 1 / rate kWh, the meter
 * flashes. Everything that blinks or updates listens to that flash, in real time.
 * Power is derived the way the firmware does it: from the time between two flashes.
 */
export type Pulse = { at: number; gap: number; watts: number; total: number };

const RATE = 1000; // imp/kWh
const LOADS: Record<string, number> = { base: 640, kettle: 2000, oven: 2300 };

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
const on = new Set<string>(['base']);
const listeners = new Set<(p: Pulse) => void>();

export const history: Pulse[] = [];
let charge = 0.72; // share of the next pulse already used
let last = performance.now() - charge * 5600;
let previous = performance.now();
let total = 12345678; // Wh on the meter
let paused = false;
let started = false;

export const load = () => [...on].reduce((sum, k) => sum + (LOADS[k] ?? 0), 0);
export const isPaused = () => paused;
export const isReduced = () => reduced.matches;

export function onPulse(fn: (p: Pulse) => void) {
  listeners.add(fn);
  const recent = history.at(-1);
  if (recent) fn(recent);
  start();
}

export function setLoad(name: string, active: boolean) {
  active ? on.add(name) : on.delete(name);
  // Without motion there is no timeline to watch, so show the settled result at once.
  if (reduced.matches) {
    history.length = 0;
    seed();
    emit(history.at(-1)!);
  }
}

export function setPaused(value: boolean) {
  paused = value;
  previous = performance.now();
  document.dispatchEvent(new CustomEvent('glow:paused', { detail: value }));
}

const emit = (p: Pulse) => listeners.forEach((fn) => fn(p));

/** Fill the past, so the trace is not empty on load. */
function seed() {
  let at = last;
  const wh = 3_600_000 / load();
  const wobble = [1, 1.03, 0.98, 1.01, 0.96, 1.02, 0.99, 1.04];
  for (let i = 0; i < 24; i++) {
    const gap = wh * wobble[i % wobble.length]!;
    history.unshift({ at, gap, watts: Math.round(3_600_000 / gap), total: total - i });
    at -= gap;
  }
}

function tick(now: number) {
  const dt = Math.min(now - previous, 1000);
  previous = now;
  if (paused) {
    last += dt;
    history.forEach((p) => (p.at += dt));
  } else {
    const drift = 1 + 0.04 * Math.sin(now / 9000) + 0.02 * Math.sin(now / 2300);
    charge += (dt * load() * drift * RATE) / 3.6e9;
    if (charge >= 1) {
      charge -= 1;
      const gap = now - last;
      last = now;
      total += 1;
      const p = { at: now, gap, watts: Math.round(3_600_000 / gap), total };
      history.push(p);
      if (history.length > 80) history.shift();
      root.dataset.lit = '';
      setTimeout(() => delete root.dataset.lit, 110);
      emit(p);
    }
  }
  requestAnimationFrame(tick);
}

function start() {
  if (started) return;
  started = true;
  seed();
  emit(history.at(-1)!);
  if (!reduced.matches) requestAnimationFrame(tick);
}

export const watts = (n: number) => n.toLocaleString('en-US');
