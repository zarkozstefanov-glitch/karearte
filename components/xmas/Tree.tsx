"use client";
import { useEffect, useState } from "react";
import { isXmas } from "./season";

/** Hero decorations: a decorated Christmas tree with presents, and twinkling stars. */
const LIGHTS = [
  [92, 62], [108, 70], [78, 96], [100, 104], [122, 98], [66, 134], [88, 142], [112, 146], [136, 136],
  [54, 176], [78, 186], [102, 190], [126, 186], [150, 174],
];
const BALLS: [number, number, string][] = [
  [86, 80, "#c8102e"], [116, 118, "#d4a017"], [72, 158, "#2f6fd1"], [140, 156, "#c8102e"], [96, 168, "#d4a017"], [60, 196, "#c8102e"], [124, 204, "#2f6fd1"],
];
const STARS = [
  { l: "6%", t: "22%", s: 16, d: 0 }, { l: "18%", t: "12%", s: 10, d: 0.8 }, { l: "44%", t: "16%", s: 12, d: 1.6 },
  { l: "56%", t: "9%", s: 18, d: 0.4 }, { l: "88%", t: "18%", s: 12, d: 1.2 }, { l: "94%", t: "56%", s: 9, d: 2 },
  { l: "3%", t: "62%", s: 10, d: 1.4 }, { l: "38%", t: "78%", s: 8, d: 0.6 },
];

export function XmasStars() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isXmas()), []);
  if (!on) return null;
  return (
    <div className="xm-stars" aria-hidden="true">
      {STARS.map((s, i) => (
        <i key={i} style={{ left: s.l, top: s.t, width: s.s, height: s.s, "--d": `${s.d}s` } as React.CSSProperties} />
      ))}
    </div>
  );
}

export function XmasTree() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isXmas()), []);
  if (!on) return null;
  return (
    <svg className="xm-tree" viewBox="0 0 200 270" aria-hidden="true">
      <defs>
        <linearGradient id="xt-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f8a55" />
          <stop offset="1" stopColor="#0f4a2c" />
        </linearGradient>
        <radialGradient id="xt-star">
          <stop offset="0" stopColor="#fff6c8" />
          <stop offset="1" stopColor="#ffd34d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="90" y="222" width="20" height="22" fill="#6b4426" />
      <path d="M100 30L40 110H70L28 170H62L16 232H184L138 170H172L130 110H160Z" fill="url(#xt-g)" />
      <path d="M100 30L40 110H70L28 170H62L16 232H100Z" fill="#000" opacity=".12" />
      {/* tinsel */}
      <path d="M62 96Q100 112 138 92M48 152Q100 170 152 148M34 210Q100 230 168 206" stroke="#f6d77a" strokeWidth="2" fill="none" strokeDasharray="1 5" strokeLinecap="round" />
      {BALLS.map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="7" fill={c} />
          <circle cx={x - 2.4} cy={y - 2.4} r="2" fill="#fff" opacity=".7" />
        </g>
      ))}
      {LIGHTS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" className="xt-light" style={{ "--d": `${(i * 0.29) % 1.6}s`, fill: ["#ffe27a", "#ff7a7a", "#8fd0ff"][i % 3] } as React.CSSProperties} />
      ))}
      <g className="xt-star">
        <circle cx="100" cy="26" r="22" fill="url(#xt-star)" />
        <path d="M100 8L105 21L119 21L108 29L112 43L100 35L88 43L92 29L81 21L95 21Z" fill="#ffd34d" stroke="#e0a91c" strokeWidth="1" />
      </g>
      {/* presents */}
      <rect x="36" y="232" width="40" height="32" rx="2" fill="#c8102e" />
      <rect x="52" y="232" width="8" height="32" fill="#f6d77a" />
      <path d="M56 232C46 220 40 226 48 232M56 232C66 220 72 226 64 232" stroke="#f6d77a" strokeWidth="3" fill="none" />
      <rect x="120" y="240" width="46" height="24" rx="2" fill="#2f6fd1" />
      <rect x="139" y="240" width="8" height="24" fill="#fbf7ee" />
      <rect x="84" y="246" width="30" height="18" rx="2" fill="#d4a017" />
      <rect x="96" y="246" width="6" height="18" fill="#c8102e" />
    </svg>
  );
}
