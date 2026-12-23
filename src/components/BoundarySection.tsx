import { useEffect, useRef, useState } from 'react';
import { PixelBitmapText, WordFillText } from './PixelBitmapText';

interface VoxelPoint {
  x: number;
  y: number;
  color: string;
}

interface Callout {
  x: number;
  y: number;
  dx: number;
  dy: number;
  text: string;
  fault?: boolean;
}

interface VoxelScene {
  points: VoxelPoint[];
  callouts: Callout[];
  maxPoints: number;
}

interface BoundaryStage {
  id: number;
  label: string;
  heading: string;
  copy: string;
  metrics: Array<{ val: string; label: string }>;
}

const STAGES: BoundaryStage[] = [
  {
    id: 0,
    label: '01 Failure Surfaces',
    heading: 'Built for faults, not quiet demos.',
    copy: 'B.Tech CSE engineer at MMMUT stress-testing distributed backends, LLM pipelines, and airfare indices against 503 outages, unredacted leaks, and volatile surge noise.',
    metrics: [
      { val: '38+', label: 'Open Repositories' },
      { val: '503', label: 'Chaos Faults Tested' },
      { val: '-41%', label: 'Surge Distortion Cut' },
    ],
  },
  {
    id: 1,
    label: '02 Fail-Closed Guardrails',
    heading: 'Zero-crate cores. Fail-closed gates.',
    copy: 'Combining Rust, C++20, and Python stdlib with WAL+fsync durability, AES-256 SQLCipher encryption, and Bifrost failover so broken upstreams degrade safely.',
    metrics: [
      { val: '299', label: 'LOC Rust Audio Codec' },
      { val: '118MS', label: 'Bifrost p95 Failover' },
      { val: '0', label: 'Runtime Black Boxes' },
    ],
  },
  {
    id: 2,
    label: '03 Verified Telemetry',
    heading: 'Shipped solo. Audited end to end.',
    copy: "2nd Place Solo at Syntax Siege '25 vs 3-member teams, 5,600+ GitHub contributions, and reproducible AI benchmarks verified by SHA-256 evidence chains.",
    metrics: [
      { val: '93.3%', label: 'CATIZEN Recall@5' },
      { val: '77/77', label: 'EdgeMed AES-256 Tests' },
      { val: '12/12', label: 'AgentBench ARS Suites' },
    ],
  },
];

const NAV_OFFSET = 64;
const DESKTOP_BP = 1024;

export function BoundarySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stageIdx, setStageIdx] = useState(0);
  const [pulsed, setPulsed] = useState(false);
  const stageRef = useRef(0);
  const manualLockUntilRef = useRef(0);
  const shockRef = useRef({ active: false, start: 0, x: 0, y: 0 });

  useEffect(() => {
    stageRef.current = stageIdx;
  }, [stageIdx]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const updateFromScroll = () => {
      raf = 0;
      if (window.innerWidth < DESKTOP_BP || prefersReduced) return;
      if (performance.now() < manualLockUntilRef.current) return;

      const rect = track.getBoundingClientRect();
      const stickyH = Math.max(1, window.innerHeight - NAV_OFFSET);
      const travel = Math.max(1, track.offsetHeight - stickyH);
      const p = Math.max(0, Math.min(1, (NAV_OFFSET - rect.top) / travel));
      const nextIdx = Math.min(STAGES.length - 1, Math.floor(p * STAGES.length));

      if (nextIdx !== stageRef.current) {
        stageRef.current = nextIdx;
        setStageIdx(nextIdx);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.__lenis?.on('scroll', onScroll);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.__lenis?.off('scroll', onScroll);
    };
  }, []);

  const handleStage = (nextId: number) => {
    stageRef.current = nextId;
    setStageIdx(nextId);

    const track = trackRef.current;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (track && window.innerWidth >= DESKTOP_BP && !prefersReduced) {
      manualLockUntilRef.current = performance.now() + 850;
      const rect = track.getBoundingClientRect();
      const stickyH = Math.max(1, window.innerHeight - NAV_OFFSET);
      const travel = Math.max(1, track.offsetHeight - stickyH);
      const targetP = (nextId + 0.35) / STAGES.length;
      const targetScrollY = window.scrollY + rect.top - NAV_OFFSET + targetP * travel;
      if (window.__lenis) {
        window.__lenis.scrollTo(targetScrollY, { duration: 0.75 });
      } else {
        window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let scenes: VoxelScene[] = [];
    let currentPts: Array<{ x: number; y: number; color: string; seed: number }> = [];
    let visible = true;
    let raf = 0;

    const buildScenes = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(300, Math.round(rect.width));
      height = Math.max(280, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const scale = width < 640 ? Math.min(width / 13.5, height / 10.5) : Math.min(width / 14.5, height / 9.8);
      const originX = width * 0.5;
      const originY = height * 0.58;
      const iso = (x: number, y: number, z: number): [number, number] => [
        originX + (x - y) * scale * 0.866,
        originY + (x + y) * scale * 0.5 - z * scale,
      ];

      const renderScene = (
        drawFn: (
          box: (
            x: number,
            y: number,
            z: number,
            sx: number,
            sy: number,
            sz: number,
            palette?: [string, string, string]
          ) => void
        ) => void,
        callouts: Callout[]
      ): VoxelScene => {
        const off = document.createElement('canvas');
        off.width = width;
        off.height = height;
        const g = off.getContext('2d');
        if (!g) return { points: [], callouts, maxPoints: 0 };

        const poly = (pts: Array<[number, number]>, color: string) => {
          g.fillStyle = color;
          g.beginPath();
          pts.forEach(([px, py], i) => (i === 0 ? g.moveTo(px, py) : g.lineTo(px, py)));
          g.closePath();
          g.fill();
        };

        const def: [string, string, string] = ['#C9D5EA', '#4A5F8C', '#1A2647'];
        const box = (
          x: number,
          y: number,
          z: number,
          sx: number,
          sy: number,
          sz: number,
          palette = def
        ) => {
          poly([iso(x, y + sy, z), iso(x + sx, y + sy, z), iso(x + sx, y + sy, z + sz), iso(x, y + sy, z + sz)], palette[1]);
          poly([iso(x + sx, y, z), iso(x + sx, y + sy, z), iso(x + sx, y + sy, z + sz), iso(x + sx, y, z + sz)], palette[2]);
          poly([iso(x, y, z + sz), iso(x + sx, y, z + sz), iso(x + sx, y + sy, z + sz), iso(x, y + sy, z + sz)], palette[0]);
        };

        drawFn(box);

        const data = g.getImageData(0, 0, width, height).data;
        const pts: VoxelPoint[] = [];
        const step = width < 640 ? 4 : 3.5;
        for (let py = 2; py < height - 2; py += step) {
          for (let px = 2; px < width - 2; px += step) {
            const idx = (Math.floor(py) * width + Math.floor(px)) * 4;
            if (data[idx + 3] > 180) {
              pts.push({
                x: px,
                y: py,
                color: `rgb(${data[idx]},${data[idx + 1]},${data[idx + 2]})`,
              });
            }
          }
        }
        // Shuffle uniformly (Fisher-Yates) so capped point budgets sample the whole structure evenly
        let sSeed = 31337;
        for (let i = pts.length - 1; i > 0; i--) {
          sSeed = (sSeed * 16807) % 2147483647;
          const j = sSeed % (i + 1);
          const tmp = pts[i];
          pts[i] = pts[j];
          pts[j] = tmp;
        }
        return { points: pts, callouts, maxPoints: pts.length };
      };

      const faultPal: [string, string, string] = ['#F8C5C7', '#E5484D', '#A32328'];
      const guardPal: [string, string, string] = ['#E8F0FE', '#33476F', '#0A1128'];
      const limePal: [string, string, string] = ['#E9FF99', '#99BF1A', '#4C6400'];
      const defPal: [string, string, string] = ['#C9D5EA', '#4A5F8C', '#1A2647'];

      const s0 = renderScene(
        (box) => {
          box(-4.6, -2.6, 0, 9.2, 5.2, 0.16);
          box(-4.4, -2.4, 0.16, 8.8, 0.65, 2.0);
          const cubes = [
            [-3.5, -1.1, 1.3],
            [-2.0, 0.4, 1.7],
            [-0.4, -0.9, 1.4],
            [1.1, 0.6, 1.6],
            [2.4, -0.8, 1.2],
            [3.2, 0.7, 1.5],
          ];
          cubes.forEach(([cx, cy, h]) => box(cx, cy, 0.16, 0.72, 0.72, h, faultPal));
        },
        [
          { ...xy(iso(-3.14, -0.74, 1.46)), dx: -scale * 2.1, dy: -scale * 1.1, text: '503 Outage · Unrouted', fault: true },
          { ...xy(iso(-1.64, 0.76, 1.86)), dx: -scale * 2.3, dy: scale * 1.2, text: 'Secret Leak · Unredacted', fault: true },
          { ...xy(iso(-0.04, -0.54, 1.56)), dx: scale * 1.3, dy: -scale * 1.6, text: 'Airfare Spike · Naive Mean', fault: true },
          { ...xy(iso(1.46, 0.96, 1.76)), dx: scale * 1.4, dy: scale * 1.3, text: 'Corrupt Write · No WAL', fault: true },
          { ...xy(iso(2.76, -0.44, 1.36)), dx: scale * 1.3, dy: -scale * 1.0, text: 'Noise Burst · Hallucinated', fault: true },
          { ...xy(iso(-4.4, -2.0, 2.16)), dx: -scale * 0.9, dy: -scale * 0.85, text: 'naive wrapper', fault: false },
        ]
      );

      const s1 = renderScene(
        (box) => {
          box(-4.6, -2.6, 0, 9.2, 5.2, 0.16);
          box(-4.2, -0.5, 0.16, 0.85, 1.1, 2.8, guardPal);
          box(-2.4, -1.2, 0.16, 0.95, 2.4, 2.2);
          box(-0.6, -0.7, 0.16, 1.1, 1.4, 3.2, guardPal);
          box(1.4, -1.4, 0.16, 1.0, 2.8, 2.1);
          box(3.2, -0.5, 0.16, 0.85, 1.1, 2.7, limePal);
        },
        [
          { ...xy(iso(-3.77, 0.05, 2.96)), dx: -scale * 2.0, dy: -scale * 0.55, text: 'CATIZEN · Redact Gate' },
          { ...xy(iso(-1.92, 0.0, 2.36)), dx: -scale * 2.3, dy: scale * 1.45, text: 'Bifrost · 118ms Failover' },
          { ...xy(iso(-0.05, 0.0, 3.36)), dx: scale * 1.25, dy: -scale * 0.85, text: 'Jevons + Laspeyres CPI' },
          { ...xy(iso(1.9, 0.0, 2.26)), dx: scale * 1.85, dy: scale * 1.55, text: 'WAL + os.fsync() + CRC32' },
          { ...xy(iso(3.62, 0.05, 2.86)), dx: scale * 1.5, dy: -scale * 0.95, text: 'SHA-256 Verified' },
        ]
      );

      const s2 = renderScene(
        (box) => {
          box(-4.6, -1.8, 0, 9.2, 3.6, 0.16);
          const bars = [1, 2, 3, 4.4, 5.2];
          bars.forEach((h, i) => {
            const x = -3.8 + i * 1.7;
            const pal = i === 4 ? limePal : i >= 2 ? guardPal : defPal;
            for (let k = 0; k < Math.floor(h); k++) {
              box(x, -0.55, 0.16 + k * 0.62, 1.05, 1.1, 0.54, pal);
            }
          });
        },
        [
          { ...xy(iso(-3.3, 0, 0.8)), dx: -scale * 1.9, dy: -scale * 0.7, text: '38+ Open Repos' },
          { ...xy(iso(-1.6, 0, 1.4)), dx: -scale * 1.7, dy: scale * 1.25, text: '77/77 EdgeMed Tests' },
          { ...xy(iso(0.1, 0, 2.0)), dx: -scale * 0.4, dy: -scale * 1.4, text: '12/12 ARS Chaos' },
          { ...xy(iso(1.8, 0, 2.7)), dx: scale * 1.2, dy: scale * 1.0, text: '93.3% Recall@5' },
          { ...xy(iso(3.5, 0, 3.3)), dx: scale * 1.1, dy: -scale * 0.8, text: '0% False Claims' },
        ]
      );

      scenes = [s0, s1, s2];
      const maxN = Math.min(8200, Math.max(s0.maxPoints, s1.maxPoints, s2.maxPoints));
      currentPts = Array.from({ length: maxN }, (_, i) => {
        const ref = s0.points[i % Math.max(1, s0.points.length)] ?? { x: width / 2, y: height / 2, color: '#33476f' };
        return { x: ref.x, y: ref.y, color: ref.color, seed: (i * 1.618033) % 1 };
      });
    };

    const draw = (now: number) => {
      const ctx = canvas.getContext('2d');
      if (!ctx || !scenes.length) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle isometric dot floor grid
      ctx.fillStyle = 'rgba(159, 176, 207, 0.25)';
      const gx = 28;
      for (let y = 24; y < height - 20; y += gx) {
        for (let x = 24; x < width - 20; x += gx) {
          ctx.fillRect(x, y, 1.5, 1.5);
        }
      }

      const targetScene = scenes[stageRef.current] ?? scenes[0];
      const t = now * 0.001;
      const shock = shockRef.current;
      const shockElapsed = shock.active ? (now - shock.start) / 1400 : 1;
      if (shock.active && shockElapsed >= 1) shock.active = false;

      const lerp = reduce ? 1 : 0.1;
      const size = width < 640 ? 2.6 : 2.3;

      for (let i = 0; i < currentPts.length; i++) {
        const cp = currentPts[i];
        const tp = targetScene.points[i % Math.max(1, targetScene.points.length)];
        if (!tp) continue;

        cp.x += (tp.x - cp.x) * lerp;
        cp.y += (tp.y - cp.y) * lerp;
        cp.color = tp.color;

        let dx = 0;
        let dy = reduce ? 0 : Math.sin(t * 1.4 + cp.seed * 6.28) * 0.65;

        if (shock.active && !reduce) {
          const sx = cp.x - shock.x;
          const sy = cp.y - shock.y;
          const dist = Math.hypot(sx, sy) || 1;
          const ring = Math.max(0, 1 - Math.abs(dist - shockElapsed * 380) / 85);
          const amp = (1 - shockElapsed) * ring * 26;
          dx += (sx / dist) * amp;
          dy += (sy / dist) * amp;
        }

        ctx.fillStyle = cp.color;
        ctx.fillRect(cp.x + dx - size / 2, cp.y + dy - size / 2, size, size);
      }

      // Crisp leader callouts (desktop full labels, compact mobile)
      const showCount = width < 640 ? 3 : targetScene.callouts.length;
      ctx.font = `${width < 640 ? 10 : 11.5}px 'JetBrains Mono', ui-monospace, monospace`;
      ctx.textBaseline = 'middle';

      for (let i = 0; i < showCount; i++) {
        const c = targetScene.callouts[i];
        const accent = c.fault ? '#C7353A' : '#33476F';
        ctx.fillStyle = accent;
        ctx.fillRect(c.x - 2.5, c.y - 2.5, 5, 5);

        const ex = c.x + c.dx;
        const ey = c.y + c.dy;
        ctx.strokeStyle = c.fault ? 'rgba(229,72,77,0.55)' : 'rgba(51,71,111,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        const tw = ctx.measureText(c.text).width + 16;
        const bx = Math.max(10, Math.min(width - tw - 10, c.dx < 0 ? ex - tw : ex));
        const by = Math.max(10, Math.min(height - 32, ey - 12));

        ctx.fillStyle = 'rgba(255,255,255,0.96)';
        ctx.strokeStyle = c.fault ? 'rgba(229,72,77,0.38)' : 'rgba(51,71,111,0.28)';
        ctx.fillRect(bx, by, tw, 24);
        ctx.strokeRect(bx, by, tw, 24);

        ctx.fillStyle = accent;
        ctx.fillText(c.text, bx + 8, by + 12.5);
      }

      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      setPulsed(true);
      shockRef.current = {
        active: true,
        start: performance.now(),
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    buildScenes();
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => {
      buildScenes();
      if (reduce) draw(performance.now());
    });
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
      { threshold: 0.05 }
    );
    io.observe(canvas);

    canvas.addEventListener('click', onClick);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('click', onClick);
    };
  }, []);

  const activeStage = STAGES[stageIdx] ?? STAGES[0];

  return (
    <section
      id="boundaries"
      data-polarity="light"
      className="bg-grid-light relative scroll-mt-20 border-b border-[#e7ebf0] bg-white py-16 text-[#0a1128] lg:py-0 lg:pb-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div ref={trackRef} className="lg:min-h-[270vh]">
          <div className="lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-64px)] lg:flex-col lg:justify-center lg:py-3 xl:py-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
              <div className="max-w-[680px]">
                <p className="mb-2 font-tech text-[11px] font-semibold tracking-[0.14em] text-[#33476f] uppercase">
                  ■ 03 / Architectural Boundaries
                </p>
                <WordFillText
                  text="Software fails quietly at the boundaries."
                  className="font-display text-[clamp(26px,3.2vw,44px)] font-medium leading-[1.06] tracking-[-0.03em]"
                />
              </div>

              <div className="flex shrink-0 flex-wrap gap-1.5 sm:flex-nowrap">
                {STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleStage(st.id)}
                    className={`cursor-pointer whitespace-nowrap border px-3 py-1.5 font-tech text-[11px] tracking-[0.06em] uppercase transition-colors ${
                      stageIdx === st.id
                        ? 'border-[#0a1128] bg-[#0a1128] text-white'
                        : 'border-[#d7dde6] bg-white text-[#5e646b] hover:border-[#0a1128] hover:text-[#0a1128]'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Isometric Dot-Voxel Interactive Canvas */}
            <div className="relative mt-5 h-[340px] w-full overflow-hidden border border-[#e7ebf0] bg-[#fafbfc] sm:h-[410px] lg:mt-4 lg:h-[min(450px,calc(100vh-375px))] xl:mt-5">
              <canvas
                ref={canvasRef}
                className="block h-full w-full cursor-pointer"
                aria-label="Interactive isometric dot-voxel failure boundary visualization"
              />
              <span
                className={`pointer-events-none absolute right-3 bottom-3 border border-[#e7ebf0] bg-white/90 px-2 py-1 font-mono-tech text-[10px] text-[#5e646b] transition-opacity duration-500 ${
                  pulsed ? 'opacity-35' : 'opacity-100'
                }`}
              >
                Click anywhere to trigger voxel pulse
              </span>
            </div>

            {/* Per-Stage Swapping Lower-Left Bio Narrative + Lower-Right Pixel Metrics */}
            <div
              key={activeStage.id}
              className="ww-reveal mt-5 grid grid-cols-1 items-end gap-6 lg:mt-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 xl:mt-6"
            >
              <div className="max-w-[520px]">
                <h3 className="font-display text-[clamp(22px,2.2vw,32px)] font-medium leading-[1.14] tracking-[-0.025em] text-[#0a1128]">
                  {activeStage.heading}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.58] text-[#5e646b]">
                  {activeStage.copy}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6">
                {activeStage.metrics.map((item) => (
                  <div key={item.label} className="border-l border-[#d7dde6] pl-4">
                    <PixelBitmapText
                      value={item.val}
                      cellSize={4.2}
                      gap={1.4}
                      color="#0a1128"
                      accentColor="#33476f"
                    />
                    <p className="mt-2 text-[12px] font-medium text-[#5e646b]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Orthogonal Circuit Hook-Line Divider SVG */}
        <div className="mt-8 hidden md:block" aria-hidden="true">
          <svg viewBox="0 0 1200 44" className="h-11 w-full" fill="none">
            <path d="M0 22 H420 V8 H760 V34 H1200" stroke="#c9d5ea" strokeWidth="1.2" />
            <rect x="415" y="17" width="10" height="10" fill="#0a1128" />
            <rect x="755" y="3" width="10" height="10" fill="#33476f" />
            <text x="434" y="18" fontSize="10" fill="#5e646b" fontFamily="JetBrains Mono, monospace">
              redact_secrets()
            </text>
            <text x="774" y="12" fontSize="10" fill="#5e646b" fontFamily="JetBrains Mono, monospace">
              sha256_verify() → fail_closed
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}

function xy(pair: [number, number]): { x: number; y: number } {
  return { x: pair[0], y: pair[1] };
}
