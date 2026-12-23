import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { JOURNEY_CHAPTERS } from '../data/portfolio';
import { uiStore } from '../state/uiStore';

const STRAND_LABELS = ['Python 3.12', 'Rust Stdlib', 'C++20', 'Kubernetes', 'Bifrost', 'SQLCipher'];

interface ClusterNode {
  name: string;
  id: string;
  metric: string;
  ok: boolean;
  rx: number;
  ry: number;
  samples: Array<[string, string]>;
}

const CLUSTERS: ClusterNode[] = [
  {
    name: 'CATIZEN',
    id: 'catizen_v5',
    metric: '93.3% R@5',
    ok: true,
    rx: 0.2,
    ry: 0.56,
    samples: [
      ['POST /redact', '200'],
      ['VEC bm25_fusion', '93.3%'],
      ['AUDIT sha256', 'PASS'],
    ],
  },
  {
    name: 'Illuminati',
    id: 'ars_chaos',
    metric: '12/12 ARS',
    ok: true,
    rx: 0.4,
    ry: 0.56,
    samples: [
      ['INJECT http_503', 'FAILOVER'],
      ['ROUTE bifrost', '118ms'],
      ['BUDGET guard', 'OK'],
    ],
  },
  {
    name: 'VayuSutra',
    id: 'sih26056',
    metric: 'CPI-24',
    ok: true,
    rx: 0.6,
    ry: 0.56,
    samples: [
      ['INDEX jevons', 'COMPUTED'],
      ['WEIGHT laspeyres', '−41%'],
      ['DGCA reconcile', '200'],
    ],
  },
  {
    name: 'ChimeDrop',
    id: 'rust_299',
    metric: '0/300 ERR',
    ok: true,
    rx: 0.8,
    ry: 0.56,
    samples: [
      ['DSP encode', '299 LOC'],
      ['CRATES external', '0'],
      ['DECODE noise', 'FAIL_CLOSED'],
    ],
  },
];

export function SystemsJourneySection() {
  const outerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const progressRef = useRef(0);
  const targetStageRef = useRef<number | null>(null);
  const manualStageRef = useRef<number | null>(null);

  const jumpToStage = (idx: number) => {
    setActiveIdx(idx);
    targetStageRef.current = idx;
    manualStageRef.current = idx;
    progressRef.current = idx / (JOURNEY_CHAPTERS.length - 1);
    const outer = outerRef.current;
    if (!outer) return;
    if (window.innerWidth >= 768) {
      const rect = outer.getBoundingClientRect();
      const scrollable = Math.max(1, outer.offsetHeight - window.innerHeight);
      const targetTop = window.scrollY + rect.top + (idx / (JOURNEY_CHAPTERS.length - 1)) * scrollable;
      if (window.__lenis) {
        window.__lenis.scrollTo(targetTop, { duration: 0.85 });
      } else {
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
      window.setTimeout(() => {
        targetStageRef.current = null;
      }, 950);
    } else {
      window.setTimeout(() => {
        targetStageRef.current = null;
      }, 300);
    }
  };

  useEffect(() => {
    const outer = outerRef.current;
    const canvas = canvasRef.current;
    if (!outer || !canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let raf = 0;
    let pointer = { x: -999, y: -999, active: false };
    let smoothStage = 0;
    let reticlePos = { x: 0, y: 0, init: false };

    // Seeded deterministic PRNG
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };

    const particleCount = 420;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      i,
      strand: i % 6,
      cluster: i % 4,
      u: rand(),
      speed: 0.06 + rand() * 0.08,
      ang: rand() * Math.PI * 2,
      rad: Math.sqrt(rand()),
      phase: rand() * Math.PI * 2,
      size: 1.8 + rand() * 1.6,
    }));

    // Build fingerprint/core pixel matrix normalized coordinates (-1..1)
    const coreDots: Array<{ nx: number; ny: number }> = [];
    for (let y = -1; y <= 1; y += 0.085) {
      for (let x = -0.85; x <= 0.85; x += 0.085) {
        const d = Math.hypot(x / 0.82, y);
        const ridge = Math.sin(d * 18 + Math.atan2(y, x) * 2) * 0.5 + 0.5;
        if (d < 0.98 && ridge > 0.36) {
          coreDots.push({ nx: x, ny: y });
        }
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, Math.round(rect.width));
      height = Math.max(420, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const onScroll = () => {
      if (window.innerWidth < 768 && manualStageRef.current !== null) return;
      const rect = outer.getBoundingClientRect();
      const scrollable = Math.max(1, outer.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));
      progressRef.current = p;
      if (targetStageRef.current === null) {
        const idx = Math.max(0, Math.min(5, Math.round(p * 5)));
        setActiveIdx((prev) => (prev === idx ? prev : idx));
      }
    };

    const cubic = (
      p0: [number, number],
      p1: [number, number],
      p2: [number, number],
      p3: [number, number],
      t: number
    ): [number, number] => {
      const u = 1 - t;
      return [
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
      ];
    };

    const draw = (now: number) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      const targetStage = progressRef.current * 5;
      smoothStage += (targetStage - smoothStage) * (reduce ? 1 : 0.14);
      const s = smoothStage;

      // Stage weight helper
      const wOf = (idx: number, spread = 0.72) =>
        Math.max(0, Math.min(1, 1 - Math.abs(s - idx) / spread));

      const w0 = wOf(0, 0.85);
      const w1 = wOf(1, 0.85);
      const w2 = wOf(2, 0.85);
      const w3 = wOf(3, 0.85);
      const w4 = wOf(4, 0.85);
      const w5 = wOf(5, 0.85);

      const cx = width * 0.5;
      const cy = height * 0.64;

      // Subtle dark telemetry horizontal guide
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.stroke();

      // --- STAGE 01: Flowing Bézier streamlines converging into pixel-dot core (ar_3.png) ---
      if (w0 > 0.02) {
        const coreX = width * 0.56;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        for (let st = 0; st < 6; st++) {
          const yStart = height * (0.43 + st * 0.072);
          const ctrlY = yStart + Math.sin(t * 0.9 + st) * 26;
          for (let sub = 0; sub < 3; sub++) {
            const offY = (sub - 1) * 18;
            ctx.strokeStyle = `rgba(159, 176, 207, ${(w0 * (sub === 1 ? 0.42 : 0.2)).toFixed(3)})`;
            ctx.lineWidth = sub === 1 ? 1.3 : 0.8;
            ctx.beginPath();
            for (let k = 0; k <= 36; k++) {
              const u = k / 36;
              const pluck =
                pointer.active && u < 0.9
                  ? Math.max(0, 1 - Math.abs(pointer.x - width * 0.06 - u * (coreX - width * 0.06)) / 110) *
                    Math.sin(t * 8 + st) *
                    16
                  : 0;
              const [px, py] = cubic(
                [width * 0.04, yStart + offY],
                [width * 0.24, ctrlY + offY + pluck],
                [width * 0.4, cy + (st - 2.5) * 24],
                [coreX - 66, cy],
                u
              );
              if (k === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }

          // Label
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = `rgba(201, 213, 234, ${(w0 * 0.78).toFixed(3)})`;
          ctx.font = '400 12px Outfit, system-ui, sans-serif';
          ctx.fillText(STRAND_LABELS[st], width * 0.04 + (st % 2) * 26, yStart - 16);
          ctx.globalCompositeOperation = 'lighter';
        }

        // Traveling bright square packets on streams
        particles.slice(0, 120).forEach((p) => {
          const u = (p.u + t * p.speed) % 1;
          const yStart = height * (0.43 + p.strand * 0.072);
          const [px, py] = cubic(
            [width * 0.04, yStart],
            [width * 0.24, yStart + Math.sin(t * 0.9 + p.strand) * 26],
            [width * 0.4, cy + (p.strand - 2.5) * 24],
            [coreX - 66, cy],
            u
          );
          ctx.fillStyle = `rgba(230, 237, 248, ${(w0 * (0.35 + u * 0.65)).toFixed(3)})`;
          ctx.fillRect(px - 2, py - 2, 4, 4);
        });

        // Target pixel core
        coreDots.forEach((cd, i) => {
          const shimmer = 0.55 + Math.sin(t * 2.2 + i * 0.3) * 0.35;
          const px = coreX + cd.nx * Math.min(width, height) * 0.16;
          const py = cy + cd.ny * Math.min(width, height) * 0.18;
          ctx.fillStyle =
            i % 9 === 0
              ? `rgba(255,255,255,${(w0 * shimmer).toFixed(3)})`
              : `rgba(159,176,207,${(w0 * shimmer * 0.85).toFixed(3)})`;
          ctx.fillRect(px - 2, py - 2, 4, 4);
        });
        ctx.restore();
      }

      // --- STAGE 02: CATIZEN Fingerprint Matrix + Scanline ---
      if (w1 > 0.02) {
        const radius = Math.min(width * 0.22, height * 0.21);
        const scanY = cy - radius + ((t * 95) % (radius * 2));
        coreDots.forEach((cd, i) => {
          let px = cx + cd.nx * radius;
          let py = cy + cd.ny * radius * 1.1;
          if (pointer.active) {
            const dx = px - pointer.x;
            const dy = py - pointer.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < 110) {
              const f = (1 - dist / 110) * 18;
              px += (dx / dist) * f;
              py += (dy / dist) * f;
            }
          }
          const nearScan = Math.max(0, 1 - Math.abs(py - scanY) / 26);
          const alpha = w1 * Math.min(1, 0.35 + (i % 5) * 0.12 + nearScan * 0.65);
          ctx.fillStyle =
            nearScan > 0.4
              ? `rgba(212, 255, 62, ${alpha.toFixed(3)})`
              : `rgba(214, 226, 255, ${alpha.toFixed(3)})`;
          ctx.fillRect(px - 2.4, py - 2.4, 4.8, 4.8);
        });
        ctx.fillStyle = `rgba(159,176,207,${(w1 * 0.85).toFixed(3)})`;
        ctx.font = '500 11px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('catizen_v5 · sha256 verified · 93.3% R@5', cx, cy + radius * 1.32);
        ctx.textAlign = 'left';
      }

      // --- STAGE 03: 4 Pulsing System Clusters + Tactical Hover Reticle ---
      if (w2 > 0.02) {
        const isMob = width < 640;
        const cr = isMob ? Math.min(width * 0.12, height * 0.068) : Math.min(width * 0.075, height * 0.105);
        const posOf = (cl: ClusterNode, ci: number) =>
          isMob
            ? {
                kx: width * (ci % 2 === 0 ? 0.28 : 0.72),
                ky: height * (ci < 2 ? 0.56 : 0.76),
              }
            : { kx: cl.rx * width, ky: height * 0.64 };

        let hoveredCluster = 1;
        let minDist = 99999;

        CLUSTERS.forEach((cl, ci) => {
          const { kx, ky } = posOf(cl, ci);
          if (pointer.active) {
            const d = Math.hypot(pointer.x - kx, pointer.y - ky);
            if (d < minDist) {
              minDist = d;
              hoveredCluster = ci;
            }
          }
        });

        particles.forEach((p) => {
          const cl = CLUSTERS[p.cluster];
          const { kx, ky } = posOf(cl, p.cluster);
          const ang = p.ang + t * (0.28 + (p.cluster % 2) * 0.1);
          const rr = cr * (0.22 + p.rad * 0.88);
          const px = kx + Math.cos(ang) * rr;
          const py = ky + Math.sin(ang) * rr;
          ctx.fillStyle =
            p.cluster === hoveredCluster
              ? `rgba(230, 237, 248, ${(w2 * 0.92).toFixed(3)})`
              : `rgba(159, 176, 207, ${(w2 * 0.56).toFixed(3)})`;
          ctx.fillRect(px - p.size * 0.5, py - p.size * 0.5, p.size, p.size);
        });

        CLUSTERS.forEach((cl, ci) => {
          const { kx, ky } = posOf(cl, ci);
          ctx.textAlign = 'center';
          ctx.font = '500 13px Outfit, system-ui, sans-serif';
          ctx.fillStyle = `rgba(255,255,255,${(w2 * (ci === hoveredCluster ? 1 : 0.72)).toFixed(3)})`;
          ctx.fillText(cl.name, kx, ky - cr - 16);
          ctx.font = '500 10.5px JetBrains Mono, monospace';
          ctx.fillStyle = `rgba(212,255,62,${(w2 * 0.92).toFixed(3)})`;
          ctx.fillText(cl.metric, kx, ky + cr + 18);
        });
        ctx.textAlign = 'left';

        // Tactical Reticle + Floating HUD Card with smooth lerped transitions
        const activeCl = CLUSTERS[hoveredCluster];
        const { kx: tx, ky: ty } = posOf(activeCl, hoveredCluster);
        if (!reticlePos.init) {
          reticlePos = { x: tx, y: ty, init: true };
        } else {
          reticlePos.x += (tx - reticlePos.x) * (reduce ? 1 : 0.16);
          reticlePos.y += (ty - reticlePos.y) * (reduce ? 1 : 0.16);
        }
        const rx = reticlePos.x;
        const ry = reticlePos.y;
        if (w2 > 0.35 && width > 560) {
          ctx.strokeStyle = `rgba(212,255,62,${(w2 * 0.85).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          const b = 12;
          [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
          ].forEach(([sx, sy]) => {
            ctx.beginPath();
            ctx.moveTo(rx + sx * b, ry + sy * (b - 5));
            ctx.lineTo(rx + sx * b, ry + sy * b);
            ctx.lineTo(rx + sx * (b - 5), ry + sy * b);
            ctx.stroke();
          });

          const cardW = 196;
          const cardH = 74;
          const cardX = Math.max(16, Math.min(width - cardW - 16, rx + 26));
          const cardY = Math.max(120, Math.min(height - cardH - 80, ry + 26));
          ctx.fillStyle = `rgba(16,17,20,${(w2 * 0.94).toFixed(3)})`;
          ctx.strokeStyle = `rgba(159,176,207,${(w2 * 0.45).toFixed(3)})`;
          ctx.fillRect(cardX, cardY, cardW, cardH);
          ctx.strokeRect(cardX, cardY, cardW, cardH);

          const sample = activeCl.samples[Math.floor(t * 0.8) % activeCl.samples.length];
          ctx.fillStyle = `rgba(212,255,62,${w2.toFixed(3)})`;
          ctx.fillRect(cardX + 12, cardY + 14, 5, 5);
          ctx.font = '600 10px Chakra Petch, sans-serif';
          ctx.fillStyle = `rgba(201,206,216,${w2.toFixed(3)})`;
          ctx.fillText(activeCl.id.toUpperCase(), cardX + 23, cardY + 20);
          ctx.font = '500 11px JetBrains Mono, monospace';
          ctx.fillStyle = `rgba(255,255,255,${w2.toFixed(3)})`;
          ctx.fillText(sample[0], cardX + 12, cardY + 42);
          ctx.fillStyle = `rgba(126,226,184,${w2.toFixed(3)})`;
          ctx.fillText(sample[1], cardX + 12, cardY + 60);
        }
      }

      // --- STAGE 04: VayuSutra Pipeline Spine ---
      if (w3 > 0.02) {
        const nodes = [
          { x: 0.14, lbl: 'INGEST', sub: 'DGCA · OTA fares' },
          { x: 0.38, lbl: 'JEVONS', sub: 'Geometric mean' },
          { x: 0.62, lbl: 'LASPEYRES', sub: 'Route weights' },
          { x: 0.86, lbl: 'CPI-24', sub: '−41% distortion' },
        ];
        const y0 = height * 0.56;
        ctx.strokeStyle = `rgba(159,176,207,${(w3 * 0.48).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(width * 0.14, y0);
        ctx.lineTo(width * 0.86, y0);
        ctx.stroke();

        const cometX = width * (0.14 + ((t * 0.22) % 1) * 0.72);
        const grad = ctx.createLinearGradient(cometX - 80, y0, cometX, y0);
        grad.addColorStop(0, 'rgba(212,255,62,0)');
        grad.addColorStop(1, `rgba(212,255,62,${(w3 * 0.95).toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(Math.max(width * 0.14, cometX - 80), y0);
        ctx.lineTo(cometX, y0);
        ctx.stroke();

        nodes.forEach((n) => {
          const nx = n.x * width;
          ctx.fillStyle = '#171717';
          ctx.fillRect(nx - 8, y0 - 8, 16, 16);
          ctx.fillStyle = `rgba(230,237,248,${w3.toFixed(3)})`;
          ctx.fillRect(nx - 5, y0 - 5, 10, 10);
          ctx.textAlign = 'center';
          ctx.font = `600 ${width < 520 ? 10 : 12}px Chakra Petch, sans-serif`;
          ctx.fillStyle = `rgba(255,255,255,${w3.toFixed(3)})`;
          ctx.fillText(n.lbl, nx, y0 - 24);
          ctx.font = `400 ${width < 520 ? 9 : 11}px JetBrains Mono, monospace`;
          ctx.fillStyle = `rgba(159,176,207,${(w3 * 0.85).toFixed(3)})`;
          ctx.fillText(n.sub, nx, y0 + 28);
        });
        ctx.textAlign = 'left';
      }

      // --- STAGE 05: Harmonic Low-Level Lattice (ChimeDrop · EdgeMed · ImpactTrace) ---
      if (w4 > 0.02) {
        const bars = 28;
        const startX = width * 0.16;
        const span = width * 0.68;
        const step = span / bars;
        for (let i = 0; i < bars; i++) {
          const amp = (Math.sin(t * 2.4 + i * 0.45) * 0.5 + 0.5) * 92 + 24;
          const bx = startX + i * step;
          const segments = Math.floor(amp / 10);
          for (let j = 0; j < segments; j++) {
            const alpha = w4 * (0.3 + (j / segments) * 0.68);
            ctx.fillStyle =
              j === segments - 1
                ? `rgba(212, 255, 62, ${alpha.toFixed(3)})`
                : `rgba(159, 176, 207, ${alpha.toFixed(3)})`;
            ctx.fillRect(bx, height * 0.58 - j * 10, step * 0.56, 6);
            ctx.fillRect(bx, height * 0.58 + j * 10, step * 0.56, 6);
          }
        }
      }

      // --- STAGE 06: Exponential Dual Curves (exact endpoint lock) ---
      if (w5 > 0.02) {
        const x0 = width * 0.08;
        const x1 = width * 0.78;
        const baseY = height * 0.84;
        const hA = height * 0.36;
        const hB = hA * 0.78;

        // Baseline
        ctx.strokeStyle = `rgba(255,255,255,${(w5 * 0.25).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x0, baseY);
        ctx.lineTo(x1 + 30, baseY);
        ctx.stroke();

        // First principles tick
        const tickX = x0 + (x1 - x0) * 0.36;
        ctx.beginPath();
        ctx.moveTo(tickX, baseY + 6);
        ctx.lineTo(tickX, baseY + 20);
        ctx.stroke();
        ctx.font = '500 10.5px Chakra Petch, sans-serif';
        ctx.fillStyle = `rgba(161,161,161,${(w5 * 0.85).toFixed(3)})`;
        ctx.textAlign = 'center';
        ctx.fillText('FIRST PRINCIPLES', tickX, baseY + 34);
        ctx.textAlign = 'left';

        const exp1 = (u: number) => (Math.exp(3.1 * u) - 1) / (Math.exp(3.1) - 1);
        const exp2 = (u: number) => (Math.exp(4.2 * u) - 1) / (Math.exp(4.2) - 1);

        const drawCurve = (fn: (u: number) => number, amp: number, stroke: string, lw: number) => {
          ctx.save();
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lw;
          ctx.beginPath();
          for (let i = 0; i <= 100; i++) {
            const u = i / 100;
            const px = x0 + (x1 - x0) * u;
            const py = baseY - amp * fn(u);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();
          ctx.restore();
        };

        // Soft glow underlays
        drawCurve(exp1, hA, `rgba(159,176,207,${(w5 * 0.25).toFixed(3)})`, 6);
        drawCurve(exp2, hB, `rgba(255,255,255,${(w5 * 0.2).toFixed(3)})`, 6);
        // Sharp primary curves
        drawCurve(exp1, hA, `rgba(159,176,207,${w5.toFixed(3)})`, 2);
        drawCurve(exp2, hB, `rgba(255,255,255,${w5.toFixed(3)})`, 2);

        const endTopY = baseY - hA;
        const endMidY = baseY - hB;
        ctx.save();
        ctx.setLineDash([2, 4]);
        ctx.strokeStyle = `rgba(255,255,255,${(w5 * 0.35).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(x1, baseY);
        ctx.lineTo(x1, endTopY - 10);
        ctx.stroke();
        ctx.restore();

        // Square endpoints locked precisely onto curve tips
        ctx.fillStyle = `rgba(159,176,207,${w5.toFixed(3)})`;
        ctx.fillRect(x1 - 4.5, endTopY - 4.5, 9, 9);
        ctx.fillStyle = `rgba(255,255,255,${w5.toFixed(3)})`;
        ctx.fillRect(x1 - 4.5, endMidY - 4.5, 9, 9);

        ctx.font = '600 11px Chakra Petch, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillStyle = `rgba(159,176,207,${w5.toFixed(3)})`;
        ctx.fillText('SYSTEMS SHIPPED', x1 - 16, endTopY + 4);
        ctx.textAlign = 'left';
        ctx.fillStyle = `rgba(255,255,255,${w5.toFixed(3)})`;
        ctx.fillText('EXECUTION PROOF', x1 + 16, endMidY + 4);
      }

      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
    };
    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    onScroll();
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (visible && !raf && !reduce) raf = requestAnimationFrame(draw);
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(outer);

    window.addEventListener('scroll', onScroll, { passive: true });
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const current = JOURNEY_CHAPTERS[activeIdx];

  return (
    <section
      id="journey"
      ref={outerRef}
      data-polarity="dark"
      className="relative bg-[#171717] text-white md:min-h-[340vh]"
    >
      <div className="sticky top-0 flex h-[86vh] min-h-[600px] flex-col overflow-hidden md:h-screen">
        {/* Background interactive canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block h-full w-full cursor-crosshair"
          aria-label="Interactive 6-stage systems architecture canvas"
        />

        {/* Top-center chapter editorial header */}
        <div className="pointer-events-none relative z-10 mx-auto mt-20 max-w-[740px] px-5 text-center sm:mt-24">
          <p className="font-tech text-[11px] font-semibold tracking-[0.16em] text-[#9fb0cf] uppercase">
            {current.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-[clamp(26px,3.6vw,44px)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
            {current.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[14px] leading-[1.58] text-[#a1a1a1] sm:text-[15.5px]">
            {current.description}
          </p>
          <div className="pointer-events-auto mt-4 flex flex-wrap items-center justify-center gap-3">
            <span className="border border-[#2b303a] bg-[#141518]/90 px-2.5 py-1 font-mono-tech text-[10.5px] text-[#c9d5ea]">
              {current.metric}
            </span>
            <button
              type="button"
              onClick={() => uiStore.openProject(current.projectSlug)}
              className="inline-flex cursor-pointer items-center gap-1 border border-[#9fb0cf]/50 bg-[#18254d]/80 px-3 py-1 font-tech text-[11px] font-medium tracking-[0.08em] text-white uppercase transition-colors hover:border-[#d4ff3e] hover:text-[#d4ff3e]"
            >
              {current.ctaLabel} <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Floating Bottom Chapter Selector Pill */}
        <div className="relative z-20 mt-auto mb-7 flex justify-center px-4">
          <div className="flex flex-wrap items-center justify-center gap-1 border border-[#2f333c] bg-[#111215]/92 p-1.5 backdrop-blur-md">
            {JOURNEY_CHAPTERS.map((ch, idx) => (
              <button
                key={ch.index}
                type="button"
                onClick={() => jumpToStage(idx)}
                className={`cursor-pointer px-2.5 py-1.5 font-mono-tech text-[10.5px] tracking-[0.06em] transition-colors ${
                  idx === activeIdx
                    ? 'bg-white font-semibold text-[#0a1128]'
                    : 'text-[#8d96a5] hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span className="opacity-70">{ch.index}</span>
                <span className="hidden sm:inline"> / {ch.short}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
