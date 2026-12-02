"use client";

import { useEffect, useRef } from "react";

// Low heat to high heat. Index 0 is never drawn.
const RAMP = " .:-=+*xX#";
/** Pale peach at the tips deepening to crimson and wine at the core, to read on the light page. */
const PALETTE = ["#f3c9b8", "#f0b39c", "#eb9a80", "#e07a68", "#cc5050", "#b4182d", "#8e1a2e", "#6e182c", "#54162b"];
const MAX = 36;
const CELL = 14; // CSS px per character row
const FRAME_MS = 50; // 20fps: plenty for fire, cheap on battery
const BURN_TICKS = 20; // how long a click keeps feeding its flame (~1s)
const HALF_WIDTH = 7; // cells either side of the click
const LEVEL = Uint8Array.from({ length: MAX + 1 }, (_, h) =>
  h < 3 ? 0 : Math.min(RAMP.length - 1, 1 + (((h / MAX) * (RAMP.length - 1)) | 0)),
);

type Source = { x: number; y: number; life: number };

/**
 * ASCII fire that flares up from wherever the visitor clicks, then burns out.
 * One fixed canvas over the page that ignores the pointer. Nothing runs until a click: the frame loop
 * starts with the first flame and stops as soon as the last cell cools, so an idle page costs nothing.
 * Glyphs come from a pre-rendered atlas (one drawImage per burning cell). Off under reduced motion.
 */
export default function ClickFire() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    let cols = 0;
    let rows = 0;
    let cw = 0; // device px per cell
    let ch = 0;
    let heat = new Uint8Array(0);
    let atlas: HTMLCanvasElement | null = null;
    let timer = 0;
    let rand = (Math.random() * 0x7fffffff) | 1;
    const sources: Source[] = [];

    const buildAtlas = () => {
      const a = document.createElement("canvas");
      a.width = cw * RAMP.length;
      a.height = ch;
      const g = a.getContext("2d");
      if (!g) return;
      g.font = `500 ${Math.round(ch * 0.74)}px ${getComputedStyle(canvas).fontFamily}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      for (let i = 1; i < RAMP.length; i++) {
        g.fillStyle = PALETTE[i - 1];
        g.globalAlpha = 0.35 + 0.65 * ((i - 1) / (RAMP.length - 2));
        g.fillText(RAMP[i], i * cw + cw / 2, ch / 2 + 1);
      }
      atlas = a;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cellPx = innerWidth < 640 ? CELL * 0.86 : CELL;
      ch = Math.max(8, Math.round(cellPx * dpr));
      cw = Math.max(5, Math.round(cellPx * 0.62 * dpr));
      cols = Math.max(1, Math.ceil((innerWidth * dpr) / cw));
      rows = Math.max(2, Math.ceil((innerHeight * dpr) / ch));
      canvas.width = cols * cw;
      canvas.height = rows * ch;
      heat = new Uint8Array(cols * rows);
      sources.length = 0;
      buildAtlas();
    };

    /** One step of the classic spread-fire automaton: every cell pushes its heat up a row, drifting and cooling. */
    const step = () => {
      for (let n = sources.length - 1; n >= 0; n--) {
        const s = sources[n];
        for (let dx = -HALF_WIDTH; dx <= HALF_WIDTH; dx++) {
          const x = s.x + dx;
          if (x < 0 || x >= cols) continue;
          // hottest in the middle, ragged at the edges, and dying down as the source runs out
          const edge = 1 - Math.abs(dx) / (HALF_WIDTH + 1);
          const h = MAX * edge * (0.55 + 0.45 * Math.random()) * Math.min(1, s.life / 6);
          heat[s.y * cols + x] = Math.max(heat[s.y * cols + x], Math.round(h));
        }
        if (--s.life <= 0) sources.splice(n, 1);
      }
      let hot = false;
      let r = rand;
      for (let x = 0; x < cols; x++) {
        for (let y = 1; y < rows; y++) {
          const src = y * cols + x;
          const h = heat[src];
          if (h === 0) {
            heat[src - cols] = 0;
            continue;
          }
          hot = true;
          r ^= r << 13;
          r ^= r >>> 17;
          r ^= r << 5;
          let dx = x - ((r >>> 0) % 3) + 1;
          if (dx < 0) dx = 0;
          else if (dx >= cols) dx = cols - 1;
          const d = ((((r >>> 8) & 0xffff) * 2.7) / 0x10000) | 0;
          heat[(y - 1) * cols + dx] = h > d ? h - d : 0;
        }
      }
      rand = r;
      return hot || sources.length > 0;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!atlas) return;
      for (let y = 0; y < rows; y++) {
        const row = y * cols;
        for (let x = 0; x < cols; x++) {
          const glyph = LEVEL[heat[row + x]];
          if (glyph) ctx.drawImage(atlas, glyph * cw, 0, cw, ch, x * cw, y * ch, cw, ch);
        }
      }
    };

    const loop = () => {
      const alive = step();
      draw();
      if (alive) timer = window.setTimeout(loop, FRAME_MS);
      else {
        timer = 0;
        heat.fill(0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    const onClick = (e: MouseEvent) => {
      // Keyboard "clicks" have no position; typing into fields should not set them alight.
      if (reduce.matches || e.detail === 0) return;
      if ((e.target as Element).closest("input, textarea, select, [contenteditable], dialog")) return;
      const x = Math.floor((e.clientX / innerWidth) * cols);
      const y = Math.min(rows - 1, Math.floor((e.clientY / innerHeight) * rows) + 1);
      sources.push({ x, y, life: BURN_TICKS });
      if (!timer) loop();
    };

    // The canvas is pinned to the viewport, so on scroll the flames shift with the page (whole rows at a
    // time) and stay on the spot that was clicked.
    let lastScroll = scrollY;
    let carry = 0; // scrolled distance not yet worth a whole row, in device px
    const onScroll = () => {
      const delta = scrollY - lastScroll;
      lastScroll = scrollY;
      if (!timer) return;
      carry += delta * Math.min(window.devicePixelRatio || 1, 2);
      const dy = Math.trunc(carry / ch);
      if (!dy) return;
      carry -= dy * ch;
      if (Math.abs(dy) >= rows) heat.fill(0);
      else if (dy > 0) {
        heat.copyWithin(0, dy * cols);
        heat.fill(0, (rows - dy) * cols);
      } else {
        heat.copyWithin(-dy * cols, 0, (rows + dy) * cols);
        heat.fill(0, 0, -dy * cols);
      }
      for (let n = sources.length - 1; n >= 0; n--) {
        sources[n].y -= dy;
        if (sources[n].y < 1 || sources[n].y >= rows) sources.splice(n, 1);
      }
    };

    resize();
    document.fonts?.ready.then(buildAtlas);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 h-full w-full font-mono"
    />
  );
}
