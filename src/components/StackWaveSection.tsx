import { useRef, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { STACK_TABS, type RoleLens, type StackTabGroup } from '../data/portfolio';
import { uiStore } from '../state/uiStore';
import { WordFillText } from './PixelBitmapText';
import { TechLogo } from './TechLogos';

const ROLE_LENSES: Array<{ id: RoleLens; label: string }> = [
  { id: 'all', label: 'All Stack' },
  { id: 'ai', label: 'AI Systems' },
  { id: 'systems', label: 'Low-Level / Systems' },
  { id: 'backend', label: 'Backend & Cloud' },
  { id: 'frontend', label: 'Frontend & Data' },
];

export function StackWaveSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const [activeId, setActiveId] = useState<StackTabGroup['id']>('languages');
  const [lens, setLens] = useState<RoleLens>('all');
  const [waveTick, setWaveTick] = useState(0);
  const waveSeqRef = useRef(0);

  const activeGroup = STACK_TABS.find((t) => t.id === activeId) ?? STACK_TABS[0];
  const allActiveItems = activeGroup.rows.flatMap((r) => r.items);
  const matchedCount =
    lens === 'all'
      ? allActiveItems.length
      : allActiveItems.filter((item) => item.roleTags.includes(lens)).length;
  const activeLensLabel = ROLE_LENSES.find((r) => r.id === lens)?.label ?? 'All Stack';

  const triggerPixelWave = (dir: 1 | -1) => {
    const section = sectionRef.current;
    const canvas = waveCanvasRef.current;
    if (!section || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = section.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cell = 16;
    const gap = 3;
    const bandW = 220;
    const jitter = 90;
    const dur = 860;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const total = w + bandW + jitter;
    const mapX = (x: number) => (dir === 1 ? x : w - x);

    const cols = Math.ceil(w / cell);
    const rows = Math.ceil(h / cell);
    const blocks: Array<{ x: number; y: number; d: number; tone: number }> = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = c * cell;
        const by = r * cell;
        blocks.push({
          x: bx,
          y: by,
          d: mapX(bx + cell * 0.5) + Math.random() * jitter,
          tone: Math.random(),
        });
      }
    }

    const seq = ++waveSeqRef.current;
    const t0 = performance.now();

    const frame = (now: number) => {
      if (seq !== waveSeqRef.current) return;
      const p = Math.min(1, (now - t0) / dur);
      const front = ease(p) * total;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        const age = front - b.d;
        if (age < 0 || age > bandW) continue;
        const u = age / bandW;
        const a = u < 0.09 ? 1 : 1 - (u - 0.09) / 0.91;
        ctx.fillStyle =
          u < 0.09 && b.tone > 0.55
            ? `rgba(255, 255, 255, ${(a * 0.24).toFixed(3)})`
            : b.tone > 0.88
            ? `rgba(212, 255, 62, ${(a * 0.18).toFixed(3)})`
            : `rgba(159, 176, 207, ${(a * 0.25).toFixed(3)})`;
        ctx.fillRect(b.x + gap * 0.5, b.y + gap * 0.5, cell - gap, cell - gap);
      }

      if (p < 1) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    };

    requestAnimationFrame(frame);
  };

  const handleTab = (nextId: StackTabGroup['id']) => {
    if (nextId === activeId) return;
    const prevIdx = STACK_TABS.findIndex((t) => t.id === activeId);
    const nextIdx = STACK_TABS.findIndex((t) => t.id === nextId);
    const dir: 1 | -1 = nextIdx > prevIdx ? 1 : -1;
    setActiveId(nextId);
    setWaveTick((v) => v + 1);
    triggerPixelWave(dir);
  };

  const handleLens = (nextLens: RoleLens) => {
    if (nextLens === lens) return;
    setLens(nextLens);
    triggerPixelWave(1);
  };

  return (
    <section
      id="stack"
      ref={sectionRef}
      data-polarity="dark"
      className="relative scroll-mt-28 overflow-hidden bg-[#171717] py-20 text-white lg:py-28"
    >
      {/* Sweeping 16px Pixel-Block Wave Canvas */}
      <canvas
        ref={waveCanvasRef}
        className="pointer-events-none absolute inset-0 z-20 block h-full w-full"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="mb-3 font-tech text-[11px] font-semibold tracking-[0.14em] text-[#9fb0cf] uppercase">
              ■ 02 / Full Tech Stack &amp; Logos
            </p>
            <WordFillText
              dark
              text="Tools, languages & engines I ship with."
              className="font-display text-[clamp(32px,4.2vw,52px)] font-medium leading-[1.06] tracking-[-0.03em]"
            />
          </div>

          {/* Segmented Category Tab Switcher */}
          <div className="grid w-full grid-cols-2 gap-1 border border-[#2c303a] bg-[#111215] p-1 sm:inline-flex sm:w-auto sm:flex-wrap">
            {STACK_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeId === tab.id}
                onClick={() => handleTab(tab.id)}
                className={`cursor-pointer px-3 py-2 text-center font-tech text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors sm:px-3.5 sm:text-[11px] ${
                  activeId === tab.id
                    ? 'bg-white text-[#0a1128]'
                    : 'text-[#9aa1ac] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Role-Lens Spotlight Bar */}
        <div className="mt-7 flex flex-col gap-3 border-y border-[#262626] py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-[#9fb0cf]">
            <Sparkles className="h-3.5 w-3.5 text-[#d4ff3e]" />
            <span>ROLE LENS:</span>
            {lens !== 'all' && (
              <span className="border border-[#d4ff3e]/45 bg-[#d4ff3e]/10 px-2 py-0.5 text-[10px] text-[#d4ff3e]">
                {matchedCount} / {allActiveItems.length} matching {activeLensLabel}
              </span>
            )}
            {lens !== 'all' && (
              <button
                type="button"
                onClick={() => handleLens('all')}
                className="cursor-pointer text-[10.5px] text-[#9aa1ac] underline underline-offset-4 hover:text-white"
              >
                Reset
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ROLE_LENSES.map((rl) => (
              <button
                key={rl.id}
                type="button"
                onClick={() => handleLens(rl.id)}
                className={`cursor-pointer border px-2.5 py-1 font-mono-tech text-[10.5px] transition-colors ${
                  lens === rl.id
                    ? 'border-[#d4ff3e] bg-[#d4ff3e]/12 text-[#d4ff3e]'
                    : 'border-[#2c303a] bg-[#121318] text-[#9aa1ac] hover:border-[#9fb0cf] hover:text-white'
                }`}
              >
                {rl.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Category Summary */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono-tech text-[11px] tracking-[0.1em] text-[#d4ff3e] uppercase">
            {activeGroup.eyebrow}
          </p>
          <p className="max-w-[640px] text-[14px] text-[#a1a1a1]">{activeGroup.summary}</p>
        </div>

        {/* 5-Column Brand Logo Grid */}
        <div key={`${activeId}-${waveTick}`} className="mt-8 space-y-6">
          {activeGroup.rows.map((row) => (
            <div key={row.title}>
              <p className="mb-2.5 font-tech text-[11px] font-medium tracking-[0.12em] text-[#7a8291] uppercase">
                {row.title}
              </p>
              <div className="grid grid-cols-1 border-t border-l border-[#262626] sm:grid-cols-2 lg:grid-cols-5">
                {row.items.map((item, idx) => {
                  const matched = lens === 'all' || item.roleTags.includes(lens);
                  const inner = (
                    <div
                      className={`ww-cell ww-reveal group flex h-full flex-col justify-between gap-4 border-r border-b border-[#262626] p-5 transition-colors ${
                        lens !== 'all' && matched
                          ? 'bg-[#1a2230] ring-1 ring-inset ring-[#d4ff3e]/55 hover:bg-[#1f293a]'
                          : matched
                          ? 'bg-[#1a1b1f]/75 hover:bg-[#1f232c]'
                          : 'bg-[#151619]/45 opacity-35 hover:opacity-80'
                      }`}
                      style={{ animationDelay: `${idx * 45}ms` }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`flex h-10 w-10 items-center justify-center border bg-[#111216] transition-colors ${
                            lens !== 'all' && matched
                              ? 'border-[#d4ff3e]/70'
                              : 'border-[#2e3340] group-hover:border-[#9fb0cf]'
                          }`}
                        >
                          <TechLogo id={item.logoId} className="h-5 w-5" />
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#5c6472] transition-colors group-hover:text-white" />
                      </div>
                      <div>
                        <p className="font-display text-[16px] font-medium text-white">
                          {item.name}
                        </p>
                        <p className="mt-1 font-mono-tech text-[11px] text-[#8d96a5]">
                          {item.proof}
                        </p>
                      </div>
                    </div>
                  );

                  if (item.projectSlug) {
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => uiStore.openProject(item.projectSlug!)}
                        className="cursor-pointer text-left"
                      >
                        {inner}
                      </button>
                    );
                  }
                  return (
                    <a key={item.name} href={item.href} target="_blank" rel="noreferrer">
                      {inner}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
