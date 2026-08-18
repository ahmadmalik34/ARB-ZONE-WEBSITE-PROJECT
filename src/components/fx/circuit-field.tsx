"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * The always-on background: signal packets tracing orthogonal paths across a
 * faint lattice, the way current runs across a circuit board.
 *
 * Deliberately quiet — the brightest trace sits at ~40% alpha on a 1px line, so
 * it reads as depth behind the content rather than decoration competing with it.
 *
 * Cheap by design: one canvas, no shadow blur, device pixel ratio capped at 2,
 * paused when the tab is hidden, and reduced to a single static frame when the
 * visitor prefers reduced motion.
 */

const CELL = 66; // lattice pitch in CSS pixels
const TRAIL = 7; // lattice nodes remembered behind each packet
const NODE_RGB = "38, 45, 55";
const CYAN_RGB = "0, 229, 255";
const AMBER_RGB = "255, 167, 38";
const PURPLE_RGB = "210, 145, 255";
const GREEN_RGB = "0, 255, 163";
const MAGENTA_RGB = "255, 77, 210";
const BLUE_RGB = "68, 138, 255";
const PINK_RGB = "255, 110, 199";
const YELLOW_RGB = "255, 214, 0";

const DX = [1, 0, -1, 0] as const;
const DY = [0, 1, 0, -1] as const;

type Packet = {
  col: number;
  row: number;
  dir: number;
  /** Progress along the current edge, 0 → 1. */
  t: number;
  speed: number;
  trail: { col: number; row: number }[];
  rgb: string;
  age: number;
  lifespan: number;
};

/** Stable pseudo-random from lattice coordinates — same dots every frame. */
function hash(col: number, row: number) {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

export function CircuitField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let packets: Packet[] = [];
    let frame = 0;
    let last = 0;
    let elapsed = 0;

    const spawn = (): Packet => {
      const edge = Math.floor(Math.random() * 4);
      const dir = edge;
      // Enter from the edge the packet is heading away from.
      const col = dir === 0 ? -1 : dir === 2 ? cols : Math.floor(Math.random() * cols);
      const row = dir === 1 ? -1 : dir === 3 ? rows : Math.floor(Math.random() * rows);
      
      // More balanced color distribution - lots of variety!
      const rand = Math.random();
      let rgb: string;
      if (rand < 0.18) rgb = CYAN_RGB;
      else if (rand < 0.32) rgb = PURPLE_RGB;
      else if (rand < 0.46) rgb = GREEN_RGB;
      else if (rand < 0.60) rgb = MAGENTA_RGB;
      else if (rand < 0.74) rgb = BLUE_RGB;
      else if (rand < 0.85) rgb = PINK_RGB;
      else if (rand < 0.93) rgb = AMBER_RGB;
      else rgb = YELLOW_RGB;
      
      return {
        col,
        row,
        dir,
        t: 0,
        speed: 0.55 + Math.random() * 0.85, // edges per second
        trail: [],
        rgb,
        age: 0,
        lifespan: 14 + Math.random() * 16,
      };
    };

    const nodeX = (col: number, driftX: number) => col * CELL + driftX;
    const nodeY = (row: number, driftY: number) => row * CELL + driftY;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CELL) + 2;
      rows = Math.ceil(height / CELL) + 2;

      // Fewer packets on small screens, and never so many that traces cross often.
      const target = width < 768 ? 6 : width < 1280 ? 11 : 16;
      packets = Array.from({ length: target }, () => {
        const p = spawn();
        p.age = Math.random() * p.lifespan * 0.6; // stagger, so nothing pops in together
        return p;
      });
    };

    const drawLattice = (driftX: number, driftY: number, time: number) => {
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const h = hash(col, row);
          if (h > 0.16) continue;

          const x = nodeX(col, driftX);
          const y = nodeY(row, driftY);

          // A few nodes breathe, on their own offset phase.
          const lively = h < 0.022;
          const alpha = lively ? 0.35 + 0.45 * Math.sin(time * 0.0009 + h * 900) : 0.5;

          ctx.fillStyle = `rgba(${NODE_RGB}, ${alpha.toFixed(3)})`;
          ctx.fillRect(x, y, lively ? 2 : 1, lively ? 2 : 1);
        }
      }
    };

    const drawPacket = (p: Packet, driftX: number, driftY: number) => {
      const points: { x: number; y: number }[] = p.trail.map((n) => ({
        x: nodeX(n.col, driftX),
        y: nodeY(n.row, driftY),
      }));

      const fromX = nodeX(p.col, driftX);
      const fromY = nodeY(p.row, driftY);
      const toX = nodeX(p.col + DX[p.dir], driftX);
      const toY = nodeY(p.row + DY[p.dir], driftY);

      points.push({ x: fromX, y: fromY });
      points.push({ x: fromX + (toX - fromX) * p.t, y: fromY + (toY - fromY) * p.t });

      if (points.length < 2) return;

      // Fade the whole packet in as it enters and out as it expires.
      const fade = Math.min(1, p.age / 1.4, (p.lifespan - p.age) / 2.4);
      if (fade <= 0) return;

      // Brighter, thicker trails
      ctx.lineWidth = 1.5;
      for (let i = 1; i < points.length; i += 1) {
        const strength = i / (points.length - 1); // 0 at tail, 1 at head
        ctx.strokeStyle = `rgba(${p.rgb}, ${(strength * strength * 0.7 * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(points[i - 1].x, points[i - 1].y);
        ctx.lineTo(points[i].x, points[i].y);
        ctx.stroke();
      }

      // Head: larger, more vibrant glow
      const head = points[points.length - 1];
      ctx.fillStyle = `rgba(${p.rgb}, ${(0.25 * fade).toFixed(3)})`;
      ctx.fillRect(head.x - 4, head.y - 4, 8, 8);
      ctx.fillStyle = `rgba(${p.rgb}, ${(0.95 * fade).toFixed(3)})`;
      ctx.fillRect(head.x - 1.5, head.y - 1.5, 3, 3);
    };

    const step = (p: Packet, dt: number) => {
      p.age += dt;
      p.t += p.speed * dt;

      while (p.t >= 1) {
        p.t -= 1;
        p.trail.push({ col: p.col, row: p.row });
        if (p.trail.length > TRAIL) p.trail.shift();

        p.col += DX[p.dir];
        p.row += DY[p.dir];

        // Keep going straight most of the time; never double back.
        if (Math.random() < 0.28) {
          p.dir = (p.dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
        }
      }

      const outside =
        p.col < -3 || p.col > cols + 3 || p.row < -3 || p.row > rows + 3 || p.age > p.lifespan;
      if (outside) Object.assign(p, spawn());
    };

    const render = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      elapsed += dt;

      // Whole lattice drifts a few pixels, so the field is never quite static.
      const driftX = Math.sin(elapsed * 0.045) * 9 - CELL;
      const driftY = Math.cos(elapsed * 0.035) * 9 - CELL;

      ctx.clearRect(0, 0, width, height);
      drawLattice(driftX, driftY, now);

      for (const p of packets) {
        step(p, dt);
        drawPacket(p, driftX, driftY);
      }

      frame = window.requestAnimationFrame(render);
    };

    const renderStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      drawLattice(-CELL, -CELL, 0);
    };

    const start = () => {
      if (frame) return;
      last = 0;
      frame = window.requestAnimationFrame(render);
    };

    const stop = () => {
      if (!frame) return;
      window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (!reduceMotion) start();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reduceMotion) renderStaticFrame();
      }, 160);
    };

    resize();
    if (reduceMotion) renderStaticFrame();
    else start();

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduceMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 select-none">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
