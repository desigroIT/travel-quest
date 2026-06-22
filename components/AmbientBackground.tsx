'use client';

import { useEffect, useRef } from 'react';
import { useTourType } from './TourTypeContext';

/**
 * AmbientBackground — a pure-canvas layer that paints:
 *   1. Slowly drifting luminous orbs (aurora / bioluminescence feel)
 *   2. Tiny firefly-like particles that gently float & pulse
 *
 * Colour tracks the global TourTypeContext:
 *   inbound  → teal/green (hue ≈ 155)
 *   outbound → warm orange (hue ≈ 22)
 *
 * The hue is stored in a React ref so the canvas RAF loop always
 * reads the latest value without needing getComputedStyle.
 */

// ── Types ────────────────────────────────────────────────────────────────────

interface Firefly {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  opacityDir: number; // +1 or -1
  spread: number;     // 0-30 offset within hue range
}

interface Orb {
  x: number;
  y: number;
  radius: number;
  speedX: number;
  speedY: number;
  spread: number;     // 0-50 offset within hue range
  saturation: number;
  alpha: number;
}

// ── Factories ─────────────────────────────────────────────────────────────────

function createFirefly(w: number, h: number): Firefly {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    size: Math.random() * 2.5 + 1,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: (Math.random() - 0.5) * 0.3,
    opacity: Math.random() * 0.6 + 0.1,
    opacityDir: Math.random() > 0.5 ? 1 : -1,
    spread: Math.random() * 30,   // offset from the base hue
  };
}

function createOrb(w: number, h: number): Orb {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    radius: 180 + Math.random() * 220,
    speedX: (Math.random() - 0.5) * 0.15,
    speedY: (Math.random() - 0.5) * 0.12,
    spread: Math.random() * 50,   // offset from the base hue
    saturation: 60 + Math.random() * 30,
    alpha: 0.03 + Math.random() * 0.04,
  };
}

// ── Constants ────────────────────────────────────────────────────────────────

const FIREFLY_COUNT = 45;
const ORB_COUNT     = 4;

// ── Component ────────────────────────────────────────────────────────────────

export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Subscribe to the global tour-type context.
  // Store the current hue in a ref so the RAF loop can read it without
  // triggering re-renders or stale-closure bugs.
  const { theme } = useTourType();
  const hueRef = useRef<number>(theme.accentHue);

  // Keep the ref in sync whenever the theme changes.
  useEffect(() => {
    hueRef.current = theme.accentHue;
  }, [theme.accentHue]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width  = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener('resize', resize);

    const fireflies: Firefly[] = Array.from({ length: FIREFLY_COUNT }, () => createFirefly(w, h));
    const orbs:      Orb[]     = Array.from({ length: ORB_COUNT },     () => createOrb(w, h));

    // ── Draw loop ─────────────────────────────────────────────────────────

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Read hue from the ref — always up-to-date, zero cost.
      const baseHue = hueRef.current;

      // 1 — Aurora orbs ───────────────────────────────────────────────────
      for (const orb of orbs) {
        orb.x += orb.speedX;
        orb.y += orb.speedY;

        if (orb.x < -orb.radius) orb.x = w + orb.radius;
        if (orb.x > w + orb.radius) orb.x = -orb.radius;
        if (orb.y < -orb.radius) orb.y = h + orb.radius;
        if (orb.y > h + orb.radius) orb.y = -orb.radius;

        // Vary hue slightly per-orb around the base for richness
        const hue = baseHue + orb.spread * 0.6 - 15;

        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
        grad.addColorStop(0,   `hsla(${hue}, ${orb.saturation}%, 55%, ${orb.alpha})`);
        grad.addColorStop(0.5, `hsla(${hue}, ${orb.saturation}%, 38%, ${orb.alpha * 0.5})`);
        grad.addColorStop(1,   `hsla(${hue}, ${orb.saturation}%, 20%, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2 — Fireflies ─────────────────────────────────────────────────────
      for (const f of fireflies) {
        f.x += f.speedX;
        f.y += f.speedY;

        // Pulse
        f.opacity += f.opacityDir * 0.004;
        if (f.opacity >= 0.8)  { f.opacity = 0.8;  f.opacityDir = -1; }
        if (f.opacity <= 0.05) { f.opacity = 0.05; f.opacityDir =  1; }

        // Wrap
        if (f.x < 0) f.x = w;  if (f.x > w) f.x = 0;
        if (f.y < 0) f.y = h;  if (f.y > h) f.y = 0;

        const hue = baseHue + f.spread * 0.5 - 8;

        // Soft glow
        const glow = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size * 6);
        glow.addColorStop(0,   `hsla(${hue}, 85%, 70%, ${f.opacity * 0.55})`);
        glow.addColorStop(0.5, `hsla(${hue}, 80%, 55%, ${f.opacity * 0.15})`);
        glow.addColorStop(1,   `hsla(${hue}, 75%, 45%, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 6, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.fillStyle = `hsla(${hue}, 90%, 88%, ${f.opacity})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []); // RAF loop runs once; hue changes propagate via hueRef

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    />
  );
}
