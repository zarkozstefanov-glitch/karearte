"use client";
import { useEffect, useRef } from "react";
import { isXmas } from "./season";

/** Gently falling snow over the whole page (a single canvas, paused when the tab is hidden). */
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!isXmas() || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current!;
    const ctx = cv.getContext("2d")!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0, raf = 0, last = performance.now();
    type F = { x: number; y: number; r: number; v: number; p: number; s: number; o: number };
    let flakes: F[] = [];
    const make = (top = false): F => ({ x: Math.random() * W, y: top ? -10 : Math.random() * H, r: 1 + Math.random() * 2.6, v: 18 + Math.random() * 40, p: Math.random() * 6.28, s: 0.4 + Math.random() * 0.9, o: 0.5 + Math.random() * 0.5 });
    const size = () => {
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(140, (W * H) / (W < 700 ? 9000 : 11000)));
      flakes = Array.from({ length: n }, () => make());
    };
    size();
    addEventListener("resize", size);
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const day = document.documentElement.dataset.theme === "day";
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = day ? "#9fb6dc" : "#ffffff";
      for (const f of flakes) {
        f.p += dt * f.s;
        f.y += f.v * dt * (f.r / 2.2);
        f.x += Math.sin(f.p) * 0.35 + 0.08;
        if (f.y > H + 6) Object.assign(f, make(true));
        if (f.x > W + 6) f.x = -6;
        ctx.globalAlpha = f.o * (day ? 0.85 : 0.8);
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    const vis = () => { cancelAnimationFrame(raf); if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    vis();
    document.addEventListener("visibilitychange", vis);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); document.removeEventListener("visibilitychange", vis); };
  }, []);
  return <canvas ref={ref} className="xm-snow" aria-hidden="true" />;
}
