"use client";
import React, { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, type AnimationPlaybackControls } from "motion/react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/src/lib/utils";

export type GenerateRevealOptions = {
  duration: number;
  delay: number;
  reduced: boolean;
  onDone: () => void;
};
/*
 * "Agent is generating this" reveal, built from the element's own structure:
 * a dot field ripples out, guides and corner handles appear, the outline and
 * every part (boxes, text lines, icon paths) are traced in flowing dots, then
 * the real element is revealed behind a scan line. Motion drives the clock.
 */

const NS = "http://www.w3.org/2000/svg";
const GEN = {
  line: "rgb(255 255 255 / 0.5)",
  strong: "rgb(255 255 255 / 0.85)",
  ink: "rgb(255 255 255 / 0.22)",
  surface: "#163f9e",
  font: "ui-monospace, SFMono-Regular, Menlo, monospace",
};
const WIRE = { fill: "none", stroke: GEN.line, "stroke-linecap": "round", "stroke-linejoin": "round" };
const GUIDE = { fill: "none", stroke: GEN.line, "stroke-width": 1.6, "stroke-linecap": "round" };
const LABEL = { "font-family": GEN.font, "font-size": 9, fill: GEN.line, "letter-spacing": "0.02em" };
const LABEL_SMALL = { ...LABEL, "font-size": 7.5, fill: GEN.strong };
const LABEL_TAG = { ...LABEL_SMALL, "letter-spacing": "0.05em" };

const PH = {
  dots: [0, 0.3], probe: [0.02, 0.24], guides: [0.04, 0.3], outline: [0.1, 0.42],
  parts: [0.28, 0.74], reveal: [0.74, 1.055], clean: [0.84, 1.04],
} as const;
const END = 1.09;
const MAX_PARTS = 60;
const KEYS = 5;
const FLOW = 0.016;

type Range = readonly [number, number];
type Attrs = Record<string, string | number>;
type Box = { x: number; y: number; w: number; h: number };
type Line = { x: number; x2: number; y: number; h: number };
type IconPath = { tag: string; attrs: Record<string, string>; m: number[] };
type Part = Box & {
  kind: "box" | "text" | "icon";
  name: string;
  r?: number;
  interactive?: boolean;
  key?: boolean;
  lines?: Line[];
  paths?: IconPath[];
};
type Stroke = {
  el: SVGGeometryElement;
  L: number;
  gap: number;
  k?: number;
  n?: number;
  idx?: number;
  live?: boolean;
  together?: boolean;
  local?: SVGGElement;
  pt?: DOMPoint;
  head?: SVGCircleElement;
  caps?: SVGCircleElement[];
};
type Handle = { el: SVGRectElement; x: number; y: number; at?: number };
type GenPart = { strokes: Stroke[]; count: number; b: Box; name: string; key: boolean; t0: number; t1: number };
type Dot = { el: SVGCircleElement; x: number; y: number; d: number; edge: number; inside: boolean; v: number; ph: number; tr: number };
type Overlay = {
  el: HTMLElement; layer: HTMLDivElement; w: number; h: number; M: number; maxD: number; span: number;
  dots: Dot[]; parts: GenPart[]; outline: Stroke[]; guides: Stroke[];
  keys: { pt: GenPart; guides: Stroke[]; handles: Handle[]; dim: SVGTextElement }[];
  flyers: { el: SVGCircleElement; x0: number; y0: number; x1: number; y1: number; arr: number; s0: number }[];
  handles: Handle[]; probe: SVGPathElement; dim: SVGTextElement; clipRect: SVGRectElement; wire: SVGGElement;
  ret: SVGPathElement; tag: SVGTextElement; read: SVGTextElement; scan: SVGGElement; scanLine: SVGPathElement;
};

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const smooth = (a: number, b: number, x: number) => {
  const q = clamp((x - a) / (b - a));
  return q * q * (3 - 2 * q);
};
const win = (r: Range, p: number) => clamp((p - r[0]) / (r[1] - r[0]));
const f2 = (n: number) => n.toFixed(2);
const hashN = (x: number) => {
  const v = Math.sin(x * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = (t: number) => 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3;
  const cy = (t: number) => 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1, m = 0.5;
    for (let i = 0; i < 28; i++) {
      m = (lo + hi) / 2;
      if (cx(m) < x) lo = m;
      else hi = m;
    }
    return cy(m);
  };
}
const OUT = bezier(0.16, 1, 0.3, 1);
const SMOOTH_OUT = bezier(0.22, 1, 0.36, 1);

let overlayCount = 0;

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs, parent?: Element) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  parent?.appendChild(e);
  return e;
}
function rrPath(x: number, y: number, w: number, h: number, r: number) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  return `M${f2(x + r)} ${f2(y)}H${f2(x + w - r)}A${f2(r)} ${f2(r)} 0 0 1 ${f2(x + w)} ${f2(y + r)}V${f2(y + h - r)}A${f2(r)} ${f2(r)} 0 0 1 ${f2(x + w - r)} ${f2(y + h)}H${f2(x + r)}A${f2(r)} ${f2(r)} 0 0 1 ${f2(x)} ${f2(y + h - r)}V${f2(y + r)}A${f2(r)} ${f2(r)} 0 0 1 ${f2(x + r)} ${f2(y)}Z`;
}
function rrHalf(x: number, y: number, w: number, h: number, r: number, dir: number) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  const X = (v: number) => f2(x + v), Y = (v: number) => f2(y + v), R = f2(r);
  return dir
    ? `M${X(w / 2)} ${Y(0)}H${X(w - r)}A${R} ${R} 0 0 1 ${X(w)} ${Y(r)}V${Y(h - r)}A${R} ${R} 0 0 1 ${X(w - r)} ${Y(h)}H${X(w / 2)}`
    : `M${X(w / 2)} ${Y(0)}H${X(r)}A${R} ${R} 0 0 0 ${X(0)} ${Y(r)}V${Y(h - r)}A${R} ${R} 0 0 0 ${X(r)} ${Y(h)}H${X(w / 2)}`;
}

function measure(el: HTMLElement) {
  const R = el.getBoundingClientRect(), area = R.width * R.height, parts: Part[] = [];
  const rel = (r: DOMRect): Box => ({ x: r.left - R.left, y: r.top - R.top, w: r.width, h: r.height });
  const alpha = (c: string) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return c && c !== "transparent" ? 1 : 0;
    const p = m[1].split(/[ ,/]+/).filter(Boolean);
    return p.length > 3 ? +p[3] : 1;
  };
  const hidden = (n: Element) => {
    for (let x: Element | null = n; x && x !== el; x = x.parentElement) {
      const cs = getComputedStyle(x);
      if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity < 0.05) return true;
    }
    return false;
  };
  let radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  const walk = (node: Element) => {
    for (const c of node.children) {
      if (c.matches("script, style, template, [data-generate-skip]") || hidden(c)) continue;
      const r = c.getBoundingClientRect(), cs = getComputedStyle(c);
      if (!r.width || !r.height) {
        walk(c);
        continue;
      }
      if (Math.abs(r.width - R.width) < 2 && Math.abs(r.height - R.height) < 2)
        radius = Math.max(radius, parseFloat(cs.borderTopLeftRadius) || 0);
      if (c instanceof SVGSVGElement) {
        if (r.width <= 120 && r.height <= 120) {
          const paths: IconPath[] = [];
          for (const g of c.querySelectorAll<SVGGraphicsElement>("path, circle, ellipse, rect, line, polyline, polygon")) {
            if (g.closest("defs, clipPath, mask, symbol") || hidden(g)) continue;
            const m = g.getScreenCTM();
            if (!m) continue;
            const attrs: Record<string, string> = {};
            for (const a of ["d", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "x1", "y1", "x2", "y2", "points"]) {
              const v = g.getAttribute(a);
              if (v !== null) attrs[a] = v;
            }
            paths.push({ tag: g.tagName.toLowerCase(), attrs, m: [m.a, m.b, m.c, m.d, m.e - R.left, m.f - R.top] });
          }
          if (paths.length) parts.push({ kind: "icon", ...rel(r), paths, name: "svg" });
        }
        continue;
      }
      const big = r.width * r.height > area * 0.6, blurred = /blur/.test(cs.filter);
      const boxy =
        !big && !blurred &&
        (alpha(cs.backgroundColor) > 0.02 || parseFloat(cs.borderTopWidth) > 0 ||
          /^(IMG|CANVAS|VIDEO|INPUT|BUTTON|TEXTAREA|SELECT)$/.test(c.tagName) || cs.backgroundImage !== "none");
      if (boxy) {
        const role = c.getAttribute("role") || "";
        const interactive = /^(BUTTON|INPUT|A|SELECT|TEXTAREA)$/.test(c.tagName) || /button|tab|switch|checkbox|slider/.test(role);
        const name =
          c.tagName === "INPUT" || c.tagName === "TEXTAREA" ? "input"
          : c.tagName === "BUTTON" || role === "button" ? "button"
          : /^(IMG|CANVAS|VIDEO)$/.test(c.tagName) ? "image"
          : "frame";
        parts.push({ kind: "box", ...rel(r), r: Math.min(parseFloat(cs.borderTopLeftRadius) || 0, r.width / 2, r.height / 2), interactive, name });
      }
      for (const n of c.childNodes) {
        if (n.nodeType !== 3 || !n.nodeValue?.trim()) continue;
        const rg = document.createRange();
        rg.selectNodeContents(n);
        const lines: Line[] = [];
        for (const q of rg.getClientRects()) {
          const last = lines[lines.length - 1], y = q.top - R.top;
          if (last && Math.abs(last.y - y) < 2) last.x2 = Math.max(last.x2, q.right - R.left);
          else lines.push({ x: q.left - R.left, x2: q.right - R.left, y, h: q.height });
        }
        if (lines.length)
          parts.push({
            kind: "text", lines, name: "text",
            x: Math.min(...lines.map((l) => l.x)), y: lines[0].y,
            w: Math.max(...lines.map((l) => l.x2 - l.x)), h: lines.reduce((a, l) => a + l.h, 0),
          });
      }
      walk(c);
    }
  };
  walk(el);
  for (let i = parts.length - 1; i > 0; i--) {
    const p = parts[i];
    if (p.kind !== "box") continue;
    if (parts.some((q, j) => j < i && q.kind === "box" && Math.abs(q.x - p.x) < 1.5 && Math.abs(q.y - p.y) < 1.5 && Math.abs(q.w - p.w) < 1.5 && Math.abs(q.h - p.h) < 1.5))
      parts.splice(i, 1);
  }
  if (parts.length > MAX_PARTS) {
    const keep = new Set([...parts].sort((a, b) => b.w * b.h - a.w * a.h).slice(0, MAX_PARTS));
    for (let i = parts.length - 1; i >= 0; i--) if (!keep.has(parts[i])) parts.splice(i, 1);
  }
  const boxes = parts.filter((p) => p.kind === "box");
  [...boxes.filter((b) => b.interactive), ...boxes.filter((b) => !b.interactive).sort((a, b) => b.w * b.h - a.w * a.h)]
    .slice(0, KEYS)
    .forEach((k) => (k.key = true));
  return { w: R.width, h: R.height, r: Math.min(radius, R.width / 2, R.height / 2), parts };
}

function buildOverlay(el: HTMLElement, host: HTMLElement, M: ReturnType<typeof measure>): Overlay {
  const R = el.getBoundingClientRect(), H = host.getBoundingClientRect();
  const { w, h } = M, MG = 44, SP = 15, DOT_GAP = 4.8, GUIDE_GAP = 6.5, n = ++overlayCount;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, {
    position: "absolute", zIndex: "20", pointerEvents: "none",
    left: `${f2(R.left - H.left)}px`, top: `${f2(R.top - H.top)}px`, width: `${f2(w)}px`, height: `${f2(h)}px`,
  });
  const root = svg("svg", { width: f2(w), height: f2(h), viewBox: `0 0 ${f2(w)} ${f2(h)}`, style: "position:absolute;left:0;top:0;overflow:visible" }, layer);
  host.appendChild(layer);
  const defs = svg("defs", {}, root);

  const dotGroup = svg("g", {}, root), dots: Dot[] = [];
  let maxD = 0;
  for (let x = -Math.floor(MG / SP) * SP; x <= w + MG; x += SP)
    for (let y = -Math.floor(MG / SP) * SP; y <= h + MG; y += SP) {
      const d = Math.hypot(x - w / 2, y - h / 2), out = Math.max(0, -x, x - w, -y, y - h), col = Math.round(x / SP);
      dots.push({
        el: svg("circle", { cx: x, cy: y, r: 1.1, fill: GEN.ink }, dotGroup), x, y, d, edge: 1 - clamp(out / MG), inside: out === 0,
        v: 0.07 + 0.09 * hashN(col * 7.13 + n * 31.7), ph: hashN(col * 3.71 + n * 11.3) * 900, tr: 50 + 70 * hashN(col * 1.91 + n),
      });
      maxD = Math.max(maxD, d);
    }

  const stroke = (d: string, parent: Element, guide = false, extra: Attrs = {}): Stroke => {
    const e = svg("path", { d, ...(guide ? GUIDE : WIRE), ...extra }, parent);
    return { el: e, L: e.getTotalLength(), gap: guide ? GUIDE_GAP : DOT_GAP };
  };
  const head = (parent: Element, r = 2.4) => svg("circle", { r, fill: GEN.strong, opacity: 0 }, parent);

  const probe = svg("path", { d: `M0 ${-MG}V${f2(h + MG)}`, ...GUIDE, "stroke-dasharray": "0 5", opacity: 0 }, root);
  const guides = [[-MG, 0, w + MG, 0], [w, -MG, w, h + MG], [w + MG, h, -MG, h], [0, h + MG, 0, -MG]].map(([a, b, c, d]) =>
    stroke(`M${f2(a)} ${f2(b)}L${f2(c)} ${f2(d)}`, root, true),
  );
  const dim = svg("text", { x: 0, y: -10, ...LABEL }, root);

  const clip = svg("clipPath", { id: `gen-clip-${n}` }, defs);
  const clipRect = svg("rect", { x: -MG - 10, y: -MG, width: w + 2 * MG + 20, height: h + 2 * MG }, clip);
  const glow = svg("linearGradient", { id: `gen-glow-${n}`, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  svg("stop", { offset: 0, "stop-color": GEN.line, "stop-opacity": 0 }, glow);
  svg("stop", { offset: 1, "stop-color": GEN.line, "stop-opacity": 0.12 }, glow);
  const wire = svg("g", { "clip-path": `url(#gen-clip-${n})`, "stroke-width": 2.1 }, root);
  const outline = [1, 0].map((dir) => ({ ...stroke(rrHalf(0, 0, w, h, M.r, dir), wire), head: head(wire, 2.8) }));

  const parts: GenPart[] = [];
  for (const P of M.parts) {
    const strokes: Stroke[] = [];
    if (P.kind === "box" && P.key)
      [1, 0].forEach((dir) => strokes.push({ ...stroke(rrHalf(P.x, P.y, P.w, P.h, P.r ?? 0, dir), wire), together: true }));
    else if (P.kind === "box") strokes.push(stroke(rrPath(P.x, P.y, P.w, P.h, P.r ?? 0), wire));
    if (P.kind === "text")
      for (const ln of P.lines ?? []) {
        const y = ln.y + ln.h * 0.56, s = stroke(`M${f2(ln.x)} ${f2(y)}H${f2(ln.x2)}`, wire);
        s.caps = [ln.x, ln.x2].map((cx) => svg("circle", { cx: f2(cx), cy: f2(y), r: 1.7, fill: GEN.strong, opacity: 0 }, wire));
        strokes.push(s);
      }
    if (P.kind === "icon")
      for (const src of P.paths ?? []) {
        const [a, b, c, d] = src.m, k = Math.sqrt(Math.abs(a * d - b * c)) || 1;
        const g = svg("g", { transform: `matrix(${src.m.map((v) => v.toFixed(3)).join(" ")})`, "stroke-width": (1.8 / k).toFixed(3) }, wire);
        const e = document.createElementNS(NS, src.tag) as SVGGeometryElement;
        for (const [key, v] of Object.entries({ ...src.attrs, ...WIRE })) e.setAttribute(key, String(v));
        g.appendChild(e);
        strokes.push({ el: e, L: e.getTotalLength ? e.getTotalLength() : 0, gap: 3.6, k, local: g });
      }
    if (!strokes.length) continue;
    strokes.forEach((s) => (s.head = head(s.local || wire, 2.4 / (s.k || 1))));
    let ix = -1;
    strokes.forEach((s, i) => (s.idx = s.together && i > 0 && strokes[i - 1].together ? ix : ++ix));
    parts.push({ strokes, count: ix + 1, b: { x: P.x, y: P.y, w: P.w, h: P.h }, name: P.name, key: !!P.key, t0: 0, t1: 0 });
  }
  const N = parts.length, span = PH.parts[1] - PH.parts[0], dur = Math.min(0.2, span * 0.6);
  parts.forEach((pt, i) => {
    pt.t0 = PH.parts[0] + (N > 1 ? (span - dur) * (i / (N - 1)) : 0);
    pt.t1 = pt.t0 + dur;
  });

  const handle = (x: number, y: number, s: number, at?: number): Handle => ({
    el: svg("rect", { x: -s / 2, y: -s / 2, width: s, height: s, fill: GEN.surface, stroke: GEN.strong, "stroke-width": 1, transform: `translate(${f2(x)} ${f2(y)}) scale(0)` }, root),
    x, y, at,
  });
  const keys = parts.filter((pt) => pt.key).map((pt) => {
    const { x, y, w: bw, h: bh } = pt.b, E = 16;
    return {
      pt,
      guides: [[x - E, y, x + bw + E, y], [x + bw, y - E, x + bw, y + bh + E], [x + bw + E, y + bh, x - E, y + bh], [x, y + bh + E, x, y - E]].map(([a, b, c, d]) =>
        stroke(`M${f2(a)} ${f2(b)}L${f2(c)} ${f2(d)}`, root, true, { opacity: 0 }),
      ),
      handles: [[x, y], [x + bw, y], [x + bw, y + bh], [x, y + bh]].map(([hx, hy]) => handle(hx, hy, 4)),
      dim: svg("text", { x: f2(x), y: f2(y - 5), ...LABEL_SMALL, opacity: 0 }, root),
    };
  });

  const inv = (f: number) => {
    let lo = 0, hi = 1;
    for (let i = 0; i < 26; i++) {
      const m = (lo + hi) / 2;
      if (OUT(m) < f) lo = m;
      else hi = m;
    }
    return lo;
  };
  const flyers = Array.from({ length: 44 }, (_, i) => {
    const half = outline[i % 2], f = 0.06 + 0.9 * (Math.floor(i / 2) / 21), pt = half.el.getPointAtLength(half.L * f);
    const ang = hashN(i * 9.1 + n) * Math.PI * 2, dist = 30 + 70 * hashN(i * 4.7 + n * 2);
    const arr = PH.outline[0] + (PH.outline[1] - PH.outline[0]) * inv(f);
    return { el: svg("circle", { r: 1.6, fill: GEN.strong, opacity: 0 }, root), x0: pt.x + Math.cos(ang) * dist, y0: pt.y + Math.sin(ang) * dist, x1: pt.x, y1: pt.y, arr, s0: arr - 0.09 };
  });

  const ret = svg("path", { fill: "none", stroke: GEN.strong, "stroke-width": 1.2, "stroke-linecap": "round", opacity: 0 }, root);
  const tag = svg("text", { ...LABEL_TAG, opacity: 0 }, root);
  const handles = [[0, 0, 0.17], [w, 0, 0.17], [w, h, 0.37], [0, h, 0.37]].map(([x, y, at]) => handle(x, y, 5, at));
  const read = svg("text", { ...LABEL_SMALL, opacity: 0 }, root);
  const scan = svg("g", { opacity: 0 }, root);
  svg("rect", { x: 0, y: -28, width: w, height: 28, fill: `url(#gen-glow-${n})` }, scan);
  const scanLine = svg("path", { d: `M-18 0H${f2(w + 18)}`, ...GUIDE, "stroke-dasharray": "0 5" }, scan);
  svg("circle", { cx: 0, cy: 0, r: 2.3, fill: GEN.strong }, scan);
  svg("circle", { cx: w, cy: 0, r: 2.3, fill: GEN.strong }, scan);

  return { el, layer, w, h, M: MG, maxD, span: h + 2 * MG, dots, parts, outline, guides, keys, flyers, handles, probe, dim, clipRect, wire, ret, tag, read, scan, scanLine };
}

function drawStroke(s: Stroke, q: number, t: number) {
  const on = q > 0;
  s.el.style.opacity = on ? "1" : "0";
  const gap = s.gap / (s.k || 1);
  if (on) {
    const n = Math.floor((s.L * Math.min(1, q)) / gap) + 1;
    if (n !== s.n) {
      s.n = n;
      s.el.style.strokeDasharray = `${`0 ${f2(gap)} `.repeat(n - 1)}0 ${f2(s.L + 10)}`;
    }
    s.el.style.strokeDashoffset = f2(-((t * FLOW) / (s.k || 1)) % gap);
  }
  if (s.head) {
    const live = (s.live = q > 0 && q < 1);
    s.head.setAttribute("opacity", live ? "1" : "0");
    if (live) {
      s.pt = s.el.getPointAtLength(Math.floor((s.L * q) / gap) * gap);
      s.head.setAttribute("cx", f2(s.pt.x));
      s.head.setAttribute("cy", f2(s.pt.y));
    }
  }
  if (s.caps) {
    s.caps[0].setAttribute("opacity", on ? "1" : "0");
    s.caps[1].setAttribute("opacity", q >= 1 ? "1" : "0");
  }
}

function frame(G: Overlay, p: number, t: number, D: number, prev: { clipPath: string; filter: string }) {
  const { w, h } = G, clean = 1 - smooth(PH.clean[0], PH.clean[1], p);
  const sq = SMOOTH_OUT(win(PH.reveal, p)), y = sq * (h + 6) - 3;
  const fq = SMOOTH_OUT(win([PH.reveal[0], PH.reveal[1] + 0.03], p)), es = G.el.style;
  const pad = 80;
  es.opacity = p < PH.reveal[0] ? "0" : f2(fq);
  const yc = y + smooth(0.6, 1, sq) * pad;
  es.clipPath = p >= PH.reveal[1] ? prev.clipPath : `inset(-${pad}px -${pad}px ${f2(h - yc - 1)}px -${pad}px)`;
  es.filter = fq > 0 && fq < 0.99 ? `blur(${f2(3 * (1 - fq))}px)` : prev.filter;
  G.clipRect.setAttribute("y", f2(p < PH.reveal[0] ? -999 : y));
  G.clipRect.setAttribute("height", f2(h + 999));
  G.wire.setAttribute("opacity", f2(1 - 0.6 * fq));
  G.scan.setAttribute("opacity", f2(p >= PH.reveal[0] && p < PH.reveal[1] ? smooth(0, 0.12, sq) * (1 - smooth(0.85, 1, sq)) : 0));
  G.scan.setAttribute("transform", `translate(0 ${f2(y)})`);
  G.scanLine.style.strokeDashoffset = f2(-(t * FLOW * 2) % 5);

  const R = OUT(win(PH.dots, p)) * (G.maxD + 60), rainOn = smooth(0.04, 0.2, p) * (1 - smooth(0.62, 0.86, p));
  const pw = win(PH.probe, p), probeX = lerp(-G.M, w + G.M, OUT(pw));
  const probeOp = pw > 0 && pw < 1 ? smooth(0, 0.1, pw) * (1 - smooth(0.85, 1, pw)) : 0;
  G.probe.setAttribute("transform", `translate(${f2(probeX)} 0)`);
  G.probe.setAttribute("opacity", f2(probeOp * 0.8));
  let rb: Box | null = null, rOp = 0;
  const at = G.parts.reduce((k, pt, i) => (p >= pt.t0 ? i : k), -1);
  if (at >= 0 && p < PH.reveal[0] + 0.06) {
    const pt = G.parts[at], from = at ? G.parts[at - 1].b : { x: 0, y: 0, w, h }, q = OUT(clamp((p - pt.t0) / 0.05)), P = 5;
    rb = { x: lerp(from.x, pt.b.x, q) - P, y: lerp(from.y, pt.b.y, q) - P, w: lerp(from.w, pt.b.w, q) + 2 * P, h: lerp(from.h, pt.b.h, q) + 2 * P };
    rOp = smooth(PH.parts[0], PH.parts[0] + 0.04, p) * (1 - smooth(PH.reveal[0], PH.reveal[0] + 0.06, p));
    const l = Math.min(7, rb.w / 3, rb.h / 3), { x: X, y: Y, w: RW, h: RH } = rb;
    G.ret.setAttribute("d", `M${f2(X)} ${f2(Y + l)}V${f2(Y)}H${f2(X + l)}M${f2(X + RW - l)} ${f2(Y)}H${f2(X + RW)}V${f2(Y + l)}M${f2(X + RW)} ${f2(Y + RH - l)}V${f2(Y + RH)}H${f2(X + RW - l)}M${f2(X + l)} ${f2(Y + RH)}H${f2(X)}V${f2(Y + RH - l)}`);
    G.tag.setAttribute("x", f2(X));
    G.tag.setAttribute("y", f2(Y - 4));
    G.tag.textContent = `${pt.name} ${Math.round(pt.b.w)}×${Math.round(pt.b.h)}`.toUpperCase();
  }
  G.ret.setAttribute("opacity", f2(rOp));
  G.tag.setAttribute("opacity", f2(rOp));
  for (const d of G.dots) {
    const lag = R - d.d, env = clamp(lag / 50), front = p < PH.dots[1] + 0.05 ? Math.exp(-(((lag - 6) / 14) ** 2)) : 0;
    const headY = ((t * d.v + d.ph) % (G.span + d.tr)) - G.M, back = headY - d.y;
    const rain = back >= 0 && back < d.tr ? (1 - back / d.tr) ** 1.6 * rainOn * env * d.edge : 0;
    const near = rb
      ? Math.max(0, 1 - Math.max(rb.x - d.x, d.x - rb.x - rb.w, rb.y - d.y, d.y - rb.y - rb.h, 0) / 16) *
        (d.x > rb.x && d.x < rb.x + rb.w && d.y > rb.y && d.y < rb.y + rb.h ? 1 : 0.6)
      : 0;
    const probe = probeOp > 0 ? Math.exp(-(((d.x - probeX) / 9) ** 2)) * probeOp * env : 0;
    const lit = Math.max(front, rain, near * rOp * 0.8, probe), under = d.inside && p >= PH.reveal[0] && d.y < y ? 0 : 1;
    d.el.setAttribute("opacity", f2(Math.max(env * 0.5 * d.edge, lit * d.edge) * clean * under));
    d.el.setAttribute("r", f2(1.05 + lit * 0.85));
    d.el.setAttribute("fill", lit > 0.35 ? GEN.strong : GEN.ink);
  }

  const gOp = 0.5 * (1 - smooth(0.66, 0.92, p));
  G.guides.forEach((g, i) => {
    const q = OUT(clamp((p - PH.guides[0] - i * 0.03) / (PH.guides[1] - PH.guides[0] - 0.09)));
    drawStroke(g, q, t);
    g.el.style.opacity = q > 0 ? String(gOp) : "0";
  });
  const oq = OUT(win(PH.outline, p));
  G.dim.textContent = `${Math.round(w * oq)} × ${Math.round(h * oq)}   t+${((Math.min(p, 1) * D) / 1000).toFixed(2)}s`;
  G.dim.setAttribute("opacity", f2(p > PH.outline[0] ? (1 - smooth(0.66, 0.9, p)) * 0.9 : 0));
  G.outline.forEach((s) => drawStroke(s, oq, t));
  G.handles.forEach((hd) =>
    hd.el.setAttribute("transform", `translate(${f2(hd.x)} ${f2(hd.y)}) scale(${f2(OUT(clamp((p - (hd.at ?? 0)) / 0.1)) * (1 - smooth(0.82, 0.96, p)))})`),
  );
  for (const q of G.flyers) {
    const k = clamp((p - q.s0) / (q.arr - q.s0)), on = p >= q.s0 && p < q.arr + 0.01;
    q.el.setAttribute("opacity", on ? f2(smooth(0, 0.25, k)) : "0");
    if (on) {
      const e = OUT(k);
      q.el.setAttribute("cx", f2(lerp(q.x0, q.x1, e)));
      q.el.setAttribute("cy", f2(lerp(q.y0, q.y1, e)));
    }
  }
  for (const pt of G.parts) {
    const q = clamp((p - pt.t0) / (pt.t1 - pt.t0));
    pt.strokes.forEach((s) => drawStroke(s, OUT(clamp(q * pt.count - (s.idx ?? 0) * 0.75)), t));
  }
  const kOut = 1 - smooth(PH.reveal[0] - 0.02, PH.reveal[0] + 0.1, p);
  for (const K of G.keys) {
    const t0 = K.pt.t0 - 0.03, hq = OUT(clamp((p - K.pt.t0 - 0.04) / 0.08)), oq2 = OUT(clamp((p - K.pt.t0) / (K.pt.t1 - K.pt.t0)));
    K.guides.forEach((g, i) => {
      const q = OUT(clamp((p - t0 - i * 0.012) / 0.1));
      drawStroke(g, q, t);
      g.el.style.opacity = q > 0 ? f2(0.5 * kOut) : "0";
    });
    K.handles.forEach((hd) => hd.el.setAttribute("transform", `translate(${f2(hd.x)} ${f2(hd.y)}) scale(${f2(hq * kOut)})`));
    K.dim.setAttribute("opacity", f2(p > t0 ? 0.9 * kOut : 0));
    K.dim.textContent = `${Math.round(K.pt.b.w * oq2)} × ${Math.round(K.pt.b.h * oq2)}`;
  }
  let cur: Stroke | null = null;
  for (const s of [...G.outline, ...G.parts.flatMap((pt) => pt.strokes)]) if (s.live && !s.local) cur = s;
  G.read.setAttribute("opacity", cur ? "1" : "0");
  if (cur?.pt) {
    G.read.setAttribute("x", f2(cur.pt.x + 6));
    G.read.setAttribute("y", f2(cur.pt.y - 5));
    G.read.textContent = `${String(Math.round(cur.pt.x)).padStart(3, "0")}·${String(Math.round(cur.pt.y)).padStart(3, "0")}`;
  }
}

export function generate(el: HTMLElement, host: HTMLElement, opts: GenerateRevealOptions) {
  const prev = { clipPath: el.style.clipPath, filter: el.style.filter };
  let G: Overlay | null = null;
  let controls: AnimationPlaybackControls | null = null;
  let stopped = false;
  const finish = (done = true) => {
    if (stopped) return;
    stopped = true;
    controls?.stop();
    G?.layer.remove();
    Object.assign(el.style, prev, { opacity: done ? "" : "0" });
    if (done) opts.onDone();
  };
  const cancel = () => finish(false);

  if (opts.reduced) {
    controls = animate(el, { opacity: [0, 1] }, { duration: 0.2, ease: "easeOut", delay: opts.delay / 1000, onComplete: () => finish() });
    return cancel;
  }

  const D = Math.max(400, opts.duration);
  controls = animate(0, D * END, {
    duration: (D * END) / 1000,
    delay: opts.delay / 1000,
    ease: "linear",
    onUpdate: (t) => {
      if (stopped) return;
      if (!G) {
        try {
          G = buildOverlay(el, host, measure(el));
        } catch {
          return finish();
        }
      }
      frame(G, t / D, t, D, prev);
    },
    onComplete: () => finish(),
  });
  return cancel;
}

export function useGenerateReveal<T extends HTMLElement, H extends HTMLElement = HTMLDivElement>(
  options?: { duration?: number; delay?: number; enabled?: boolean },
) {
  const targetRef = useRef<T>(null);
  const hostRef = useRef<H>(null);
  const [revealed, setRevealed] = useState(false);
  const reduce = useReducedMotion();
  const duration = options?.duration ?? 4000;
  const delay = options?.delay ?? 100;
  const enabled = options?.enabled ?? true;

  useEffect(() => {
    if (!enabled) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    document.fonts.ready.then(() => {
      const el = targetRef.current;
      const host = hostRef.current;
      if (cancelled || !el || !host) return;
      stop = generate(el, host, {
        duration,
        delay,
        reduced: !!reduce,
        onDone: () => setRevealed(true),
      });
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [reduce, duration, delay, enabled]);

  return { targetRef, hostRef, revealed };
}

export function GenerateReveal({
  children,
  className,
  duration,
  delay,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
}) {
  const { targetRef, hostRef, revealed } = useGenerateReveal<HTMLDivElement>({ duration, delay });

  return (
    <div ref={hostRef} className={cn("relative", className)}>
      <div ref={targetRef} style={revealed ? undefined : { opacity: 0 }}>
        {children}
      </div>
    </div>
  );
}
