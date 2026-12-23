import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WordFillText } from './PixelBitmapText';
import { uiStore } from '../state/uiStore';

type MatrixKind = 'tr' | 'ev' | 'gw' | 'ef' | 'type';

interface BentoCardDef {
  kind: MatrixKind;
  eyebrow: string;
  title: string;
  body: string;
  metric: string;
  projectSlug: string;
  wide?: boolean;
}

const BENTO_CARDS: BentoCardDef[] = [
  {
    kind: 'tr',
    eyebrow: 'ORCHESTRATION',
    title: 'Fail-closed agent pipelines',
    body: 'Multi-lane secret redaction, hybrid BM25 + dense vector lookup, and SHA-256 verification before any fix claims completion.',
    metric: 'CATIZEN · 0% false claims',
    projectSlug: 'catizen',
  },
  {
    kind: 'ev',
    eyebrow: 'EVALUATION',
    title: 'Benchmarks over anecdotes',
    body: 'Every retrieval layer and edge store ships with deterministic assertions — Recall@K curves, chaos gates, and encrypted regression checks.',
    metric: '93.3% R@5 · 77/77 pytest',
    projectSlug: 'edgemed',
  },
  {
    kind: 'gw',
    eyebrow: 'RELIABILITY',
    title: 'Gateway failover & chaos',
    body: 'Separating Maxim Bifrost inference routing from Tavily retrieval while injecting live HTTP 503/429 outages with strict budget caps.',
    metric: 'Illuminati · 118ms p95',
    projectSlug: 'illuminati',
  },
  {
    kind: 'ef',
    eyebrow: 'ECONOMETRICS',
    title: 'Spike distortion eliminated at the root',
    body: 'VayuSutra-APIx (SIH26056) replaces fragile arithmetic averages with MoSPI CPI 2024 Jevons geometric means and modified Laspeyres route weighting.',
    metric: '−41% distortion vs naive mean',
    projectSlug: 'vayusutra',
    wide: true,
  },
  {
    kind: 'type',
    eyebrow: 'LOW-LEVEL CORES',
    title: 'Single-file durability. Zero external crates.',
    body: '299-line pure Rust pentatonic audio codec, single-binary C++20 test-impact analyzer, and pure Python stdlib WAL + os.fsync() + CRC32 replay engine.',
    metric: 'ChimeDrop · ImpactTrace · FORGE',
    projectSlug: 'chimedrop',
    wide: true,
  },
];

const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
};

const smooth = (x: number) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

function DotMatrixCanvas({ kind, seedOffset }: { kind: MatrixKind; seedOffset: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cell = 7;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let mx = -999;
    let my = -999;
    let hover = false;
    let visible = true;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(180, Math.round(rect.width));
      h = Math.max(120, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const draw = (now: number) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const t = now * 0.001 + seedOffset * 0.9;
      const cols = Math.floor(w / cell);
      const rows = Math.floor(h / cell);
      const ox = (w - cols * cell) * 0.5 + cell * 0.5;
      const oy = (h - rows * cell) * 0.5 + cell * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = ox + c * cell;
          const py = oy + r * cell;
          const u = px / w;
          const v = py / h;
          let size = 0;
          let color = '#D0D4DA';

          if (kind === 'tr') {
            const starts = [0.16, 0.3, 0.44, 0.58, 0.72, 0.85];
            const ends = [0.34, 0.5, 0.34, 0.66, 0.5, 0.66];
            if (u > 0.06 && u < 0.9) {
              for (let l = 0; l < 6; l++) {
                const lineY = starts[l] + (ends[l] - starts[l]) * smooth((u - 0.06) / 0.56);
                if (Math.abs(v - lineY) < 0.042) {
                  const pulse = ((u * 1.8 - t * 0.45 + l * 0.17) % 1 + 1) % 1;
                  const hot = pulse < 0.09;
                  size = hot ? 4.4 : 2.8;
                  color = hot ? '#0A1128' : u > 0.68 ? '#33476F' : '#9AA1AC';
                }
              }
            }
          } else if (kind === 'ev') {
            const ys = [0.24, 0.42, 0.6, 0.78];
            const targets = [0.94, 0.94, 0.48, 0.78];
            const badIdx = 2;
            const cyc = reduce ? 2.5 : t % 4.8;
            const prog = cyc < 2.1 ? smooth(cyc / 2.1) : cyc < 4.1 ? 1 : 1 - smooth((cyc - 4.1) / 0.7);
            for (let b = 0; b < 4; b++) {
              if (Math.abs(v - ys[b]) < 0.048 && u > 0.08 && u < 0.92) {
                const normU = (u - 0.08) / 0.84;
                const fill = targets[b] * prog;
                if (normU <= fill) {
                  const tip = normU > fill - 0.05;
                  size = tip ? 4.2 : 3.1;
                  color = tip && b === badIdx ? '#D64545' : tip ? '#33476F' : '#1A2647';
                } else if (c % 2 === 0) {
                  size = 1.9;
                  color = '#D5DBE5';
                }
              }
            }
          } else if (kind === 'gw') {
            if (Math.abs(u - 0.5) < 0.02 && v > 0.16 && v < 0.86) {
              size = 3.8;
              color = '#33476F';
            } else {
              const ys = [0.3, 0.51, 0.72];
              const stops = [0.92, 0.42, 0.92];
              const cyc = reduce ? 2.5 : t % 4.4;
              const prog = cyc < 2.0 ? smooth(cyc / 2.0) : cyc < 3.8 ? 1 : 1 - smooth((cyc - 3.8) / 0.6);
              for (let b = 0; b < 3; b++) {
                if (Math.abs(v - ys[b]) < 0.048 && u > 0.08 && u < 0.92) {
                  const nu = (u - 0.08) / 0.84;
                  const fill = stops[b] * prog;
                  if (nu <= fill) {
                    const tip = nu > fill - 0.05;
                    size = tip ? 4.2 : 3.0;
                    color = tip && b === 1 ? '#D64545' : '#1A2647';
                  } else if (c % 2 === 0) {
                    size = 1.8;
                    color = '#D5DBE5';
                  }
                }
              }
            }
          } else if (kind === 'ef') {
            // Dual comparative columns: noisy arithmetic vs dampened Jevons index
            const base = 0.86;
            const colCenters = [0.3, 0.7];
            const heights = [0.68, 0.42];
            for (let k = 0; k < 2; k++) {
              if (Math.abs(u - colCenters[k]) < 0.1) {
                const top = base - heights[k];
                if (v >= top && v <= base) {
                  const rel = (base - v) / heights[k];
                  if (k === 0 && rel > 0.62 && hash(c + Math.floor(t * 3), r) > 0.55) {
                    size = 3.2;
                    color = '#D64545';
                  } else if (k === 1 && v < top + 0.06) {
                    size = 3.8;
                    color = '#33476F';
                  } else {
                    size = 2.9;
                    color = k === 1 ? '#1A2647' : '#9AA1AC';
                  }
                }
              }
            }
          } else {
            // Deterministic code rows typing animation
            if (r % 2 === 0 && v > 0.14 && v < 0.86) {
              const startU = 0.08 + Math.floor(hash(1, r) * 3) * 0.05;
              const len = 0.25 + hash(2, r) * 0.52;
              if (u >= startU && u <= startU + len) {
                const cyc = reduce ? 1 : (t * 0.85 + r * 0.18) % 3.2;
                const rev = Math.max(0, Math.min(1, cyc / 1.1));
                if ((u - startU) / len <= rev) {
                  size = hash(c, r) > 0.82 ? 3.4 : 2.5;
                  color = hash(c, r) > 0.82 ? '#33476F' : '#5E6573';
                }
              }
            }
          }

          if (size === 0) {
            if (hash(c * 1.7 + seedOffset, r * 2.3) > 0.96) {
              size = 1.6;
              color = '#DFE3EB';
            } else {
              continue;
            }
          }

          if (hover) {
            const dist = Math.hypot(px - mx, py - my);
            if (dist < 64) {
              const boost = 1 - dist / 64;
              size += boost * 1.9;
              if (boost > 0.35) color = '#0A1128';
            }
          }

          ctx.fillStyle = color;
          ctx.fillRect(px - size * 0.5, py - size * 0.5, size, size);
        }
      }

      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      hover = true;
    };
    const onLeave = () => {
      hover = false;
    };

    resize();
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
      { threshold: 0.08 }
    );
    io.observe(canvas);

    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
    };
  }, [kind, seedOffset]);

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full"
      aria-hidden="true"
    />
  );
}

export function CapabilitiesBentoSection() {
  return (
    <section
      id="capabilities"
      data-polarity="light"
      className="scroll-mt-20 border-b border-[#e7ebf0] bg-white py-20 text-[#0a1128] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mb-12 max-w-[680px]">
          <p className="mb-3 font-tech text-[11px] font-semibold tracking-[0.14em] text-[#33476f] uppercase">
            ■ 04 / Core Engineering Planes
          </p>
          <WordFillText
            text="Built to stay auditable under pressure."
            className="font-display text-[clamp(32px,4.2vw,54px)] font-medium leading-[1.06] tracking-[-0.03em]"
          />
        </div>

        {/* Top 3 cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BENTO_CARDS.slice(0, 3).map((card, i) => (
            <button
              key={card.title}
              type="button"
              onClick={() => uiStore.openProject(card.projectSlug)}
              className="group flex cursor-pointer flex-col overflow-hidden border border-[#e3e7ee] bg-[#fafbfc] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a1128] hover:shadow-[0_14px_30px_rgba(10,17,40,0.06)]"
            >
              <div className="relative h-[170px] w-full border-b border-[#e7ebf0] bg-white">
                <DotMatrixCanvas kind={card.kind} seedOffset={i} />
                <span className="pointer-events-none absolute top-2.5 right-2.5 border border-[#e3e7ee] bg-white/92 px-2 py-0.5 font-mono-tech text-[9.5px] tracking-[0.06em] text-[#33476f]">
                  {card.kind === 'tr' ? 'TRACE FLOW' : card.kind === 'ev' ? 'RECALL@5 · 93.3%' : '503 FAILOVER'}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-[10px] font-semibold tracking-[0.14em] text-[#33476f] uppercase">
                      {card.eyebrow}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8a93a6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a1128]" />
                  </div>
                  <h3 className="mt-2 font-display text-[20px] font-medium tracking-[-0.02em] text-[#0a1128]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.58] text-[#5e646b]">
                    {card.body}
                  </p>
                </div>
                <p className="mt-5 font-mono-tech text-[11px] font-medium text-[#33476f]">
                  {card.metric}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom 2 wide cards */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {BENTO_CARDS.slice(3).map((card, i) => (
            <button
              key={card.title}
              type="button"
              onClick={() => uiStore.openProject(card.projectSlug)}
              className="group flex cursor-pointer flex-col overflow-hidden border border-[#e3e7ee] bg-[#fafbfc] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a1128] hover:shadow-[0_14px_30px_rgba(10,17,40,0.06)]"
            >
              <div className="relative h-[180px] w-full border-b border-[#e7ebf0] bg-white">
                <DotMatrixCanvas kind={card.kind} seedOffset={i + 3} />
                <span className="pointer-events-none absolute top-2.5 right-2.5 border border-[#e3e7ee] bg-white/92 px-2 py-0.5 font-mono-tech text-[9.5px] tracking-[0.06em] text-[#33476f]">
                  {card.kind === 'ef' ? 'CPI −41% NOISE' : '299 LOC RUST'}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-tech text-[10px] font-semibold tracking-[0.14em] text-[#33476f] uppercase">
                      {card.eyebrow}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#8a93a6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0a1128]" />
                  </div>
                  <h3 className="mt-2 font-display text-[22px] font-medium tracking-[-0.02em] text-[#0a1128]">
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-[560px] text-[14.5px] leading-[1.6] text-[#5e646b]">
                    {card.body}
                  </p>
                </div>
                <p className="mt-5 font-mono-tech text-[11.5px] font-medium text-[#33476f]">
                  {card.metric}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
