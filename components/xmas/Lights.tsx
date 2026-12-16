"use client";
import { useEffect, useRef, useState } from "react";
import { isXmas } from "./season";

/** A string of Christmas lights hanging under the header (scalloped wire, twinkling bulbs),
 *  with a few baubles and a sprig of mistletoe dangling from it. */
const COLORS = ["#ff4d4d", "#ffd34d", "#4dd68c", "#5aa8ff", "#ff8a3d", "#f26bd0"];

export function XmasLights() {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!isXmas()) return;
    setOn(true);
    const el = ref.current?.parentElement;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.round(el.getBoundingClientRect().width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!on) return <div ref={ref} hidden />;
  const small = w < 700;
  const SEG = small ? 90 : 150;
  const SAG = small ? 12 : 22;
  const k = small ? 0.62 : 1;
  const n = Math.max(3, Math.round(w / SEG));
  const seg = w / Math.max(1, n);
  const y = (t: number) => 4 + SAG * 4 * t * (1 - t);
  let d = `M0 4`;
  const bulbs: { x: number; y: number; a: number; c: string; i: number }[] = [];
  for (let s = 0; s < n; s++) {
    const x0 = s * seg;
    d += ` Q${(x0 + seg / 2).toFixed(1)} ${4 + SAG * 2} ${(x0 + seg).toFixed(1)} 4`;
    [0.2, 0.5, 0.8].forEach((t, k) => {
      const slope = SAG * 4 * (1 - 2 * t) / seg; // dy/dx
      bulbs.push({ x: x0 + seg * t, y: y(t), a: Math.atan(slope) * (180 / Math.PI), c: COLORS[(s * 3 + k) % COLORS.length], i: s * 3 + k });
    });
  }
  // baubles / mistletoe hang from the low point of a few scallops
  const hangAt = (f: number) => Math.min(n - 1, Math.max(0, Math.floor(n * f))) * seg + seg / 2;
  const hangs: { x: number; len: number; kind: string; c?: string }[] = w > 700
    ? [
        { x: hangAt(0.2), len: 70, kind: "ball", c: "#c8102e" },
        { x: hangAt(0.42), len: 40, kind: "ball", c: "#d4a017" },
        { x: hangAt(0.6), len: 92, kind: "mistletoe" },
        { x: hangAt(0.92), len: 56, kind: "ball", c: "#1f7a4d" },
      ]
    : [];

  return (
    <div ref={ref} className="xl" aria-hidden="true">
      <svg className="xl-svg" width={w} height={SAG + 40} viewBox={`0 0 ${w} ${SAG + 40}`}>
        <defs>
          <radialGradient id="xl-glass" cx="35%" cy="30%" r="70%">
            <stop offset="0" stopColor="#fff" stopOpacity=".9" />
            <stop offset=".35" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="xl-halo">
            <stop offset="0" stopColor="#fff" stopOpacity=".9" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={d} className="xl-wire" />
        {bulbs.map((b) => (
          <g key={b.i} transform={`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.a.toFixed(1)}) scale(${k})`}>
            <g className="xl-bulb" style={{ "--c": b.c, "--d": `${(b.i * 0.37) % 2.4}s` } as React.CSSProperties}>
              <circle cy="13" r="13" className="xl-halo" fill={b.c} />
              <rect x="-3" y="0" width="6" height="5" rx="1" fill="#2d3a2e" />
              <path d="M-4.6 5C-5.8 9 -4.6 17 0 19C4.6 17 5.8 9 4.6 5Z" fill={b.c} className="xl-glass" />
              <path d="M-4.6 5C-5.8 9 -4.6 17 0 19C4.6 17 5.8 9 4.6 5Z" fill="url(#xl-glass)" />
            </g>
          </g>
        ))}
      </svg>
      {hangs.map((h, i) => (
        <span key={i} className={`xl-hang xl-${h.kind}`} style={{ left: h.x, "--len": `${h.len}px`, "--sw": `${3 + i}s` } as React.CSSProperties}>
          <i className="xl-string" />
          {h.kind === "ball" ? <Bauble c={h.c!} /> : <Mistletoe />}
        </span>
      ))}
    </div>
  );
}

function Bauble({ c }: { c: string }) {
  return (
    <svg viewBox="-20 -24 40 46" width="34" height="39">
      <defs>
        <radialGradient id={`xb-${c.slice(1)}`} cx="35%" cy="32%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity=".85" />
          <stop offset=".18" stopColor={c} />
          <stop offset="1" stopColor="#1a0b10" />
        </radialGradient>
      </defs>
      <rect x="-5" y="-24" width="10" height="7" rx="1.5" fill="#d9b24a" />
      <circle r="18" fill={`url(#xb-${c.slice(1)})`} />
      <path d="M-17 -3Q0 5 17 -3" stroke="#f6d77a" strokeWidth="1.6" fill="none" opacity=".8" />
      <path d="M-16 6Q0 14 16 6" stroke="#f6d77a" strokeWidth="1" fill="none" opacity=".6" strokeDasharray="1 3" strokeLinecap="round" />
    </svg>
  );
}

function Mistletoe() {
  return (
    <svg viewBox="-34 -6 68 62" width="66" height="60">
      <path d="M0 0V18" stroke="#5b3a1e" strokeWidth="2" />
      <path d="M-7 4Q0 12 7 4L0 12Z" fill="#c8102e" />
      <path d="M0 10C-12 0 -14 -4 -8 -4C-4 -4 -2 2 0 10ZM0 10C12 0 14 -4 8 -4C4 -4 2 2 0 10Z" fill="#c8102e" />
      <path d="M0 14L-6 30M0 14L6 32" stroke="#c8102e" strokeWidth="3" strokeLinecap="round" />
      <g fill="#5f9d5c">
        <path d="M0 18C-10 18 -26 22 -30 34C-20 36 -8 30 0 18Z" />
        <path d="M0 18C10 18 26 22 30 34C20 36 8 30 0 18Z" />
        <path d="M0 18C-6 26 -14 38 -10 50C-2 44 2 30 0 18Z" fill="#78b46f" />
        <path d="M0 18C6 26 14 38 10 50C2 44 -2 30 0 18Z" fill="#78b46f" />
      </g>
      <g fill="#fbf7ee" stroke="#d9d2bf" strokeWidth=".6">
        <circle cx="-3" cy="22" r="3.4" />
        <circle cx="3.5" cy="23" r="3.4" />
        <circle cx="0" cy="27" r="3.4" />
      </g>
    </svg>
  );
}
