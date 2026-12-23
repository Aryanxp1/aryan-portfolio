import { useCallback, useEffect, useRef, useState } from 'react';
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

const NAV_OFFSET = 64;
const DESKTOP_BP = 1024;

export function StackWaveSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const [activeId, setActiveId] = useState<StackTabGroup['id']>('languages');
  const [lens, setLens] = useState<RoleLens>('all');
  const [waveTick, setWaveTick] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const activeIdxRef = useRef(0);
  const manualLockUntilRef = useRef(0);
  const waveSeqRef = useRef(0);

  const activeIdx = STACK_TABS.findIndex((t) => t.id === activeId);
  const safeActiveIdx = activeIdx >= 0 ? activeIdx : 0;
  const activeGroup = STACK_TABS[safeActiveIdx] ?? STACK_TABS[0];
  const allActiveItems = activeGroup.rows.flatMap((r) => r.items);
  const matchedCount =
    lens === 'all'
      ? allActiveItems.length
      : allActiveItems.filter((item) => item.roleTags.includes(lens)).length;
  const activeLensLabel = ROLE_LENSES.find((r) => r.id === lens)?.label ?? 'All Stack';

  const triggerPixelWave = useCallback((dir: 1 | -1) => {
    const stage = stageRef.current;
    const canvas = waveCanvasRef.current;
    if (!stage || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = stage.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w <= 0 || h <= 0) return;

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
  }, []);

  useEffect(() => {
    const outer = sectionRef.current;
    if (!outer) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastP = -1;

    const updateFromScroll = () => {
      raf = 0;
      if (window.innerWidth < DESKTOP_BP || prefersReduced) return;

      const rect = outer.getBoundingClientRect();
      const stickyH = Math.max(1, window.innerHeight - NAV_OFFSET);
      const travel = Math.max(1, outer.offsetHeight - stickyH);
      const p = Math.max(0, Math.min(1, (NAV_OFFSET - rect.top) / travel));

      if (Math.abs(p - lastP) > 0.002) {
        lastP = p;
        setScrollProgress(p);
      }

      if (performance.now() < manualLockUntilRef.current) return;

      const nextIdx = Math.min(STACK_TABS.length - 1, Math.floor(p * STACK_TABS.length));
      if (nextIdx !== activeIdxRef.current) {
        const dir: 1 | -1 = nextIdx > activeIdxRef.current ? 1 : -1;
        activeIdxRef.current = nextIdx;
        setActiveId(STACK_TABS[nextIdx].id);
        setWaveTick((v) => v + 1);
        triggerPixelWave(dir);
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
  }, [triggerPixelWave]);

  const handleTab = (nextId: StackTabGroup['id']) => {
    const nextIdx = STACK_TABS.findIndex((t) => t.id === nextId);
    if (nextIdx < 0) return;

    const prevIdx = activeIdxRef.current;
    if (nextId !== activeId) {
      const dir: 1 | -1 = nextIdx > prevIdx ? 1 : -1;
      activeIdxRef.current = nextIdx;
      setActiveId(nextId);
      setWaveTick((v) => v + 1);
      triggerPixelWave(dir);
    }

    const outer = sectionRef.current;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (outer && window.innerWidth >= DESKTOP_BP && !prefersReduced) {
      manualLockUntilRef.current = performance.now() + 850;
      const rect = outer.getBoundingClientRect();
      const stickyH = Math.max(1, window.innerHeight - NAV_OFFSET);
      const travel = Math.max(1, outer.offsetHeight - stickyH);
      const targetP = (nextIdx + 0.35) / STACK_TABS.length;
      const targetScrollY = window.scrollY + rect.top - NAV_OFFSET + targetP * travel;
      setScrollProgress(targetP);
      if (window.__lenis) {
        window.__lenis.scrollTo(targetScrollY, { duration: 0.75 });
      } else {
        window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
      }
    }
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
      className="relative scroll-mt-20 bg-[#171717] text-white lg:min-h-[340vh]"
    >
      {/* Inner Sticky Frame — overflow-hidden lives here so position: sticky works cleanly */}
      <div
        ref={stageRef}
        className="relative overflow-hidden py-14 lg:sticky lg:top-16 lg:flex lg:min-h-[calc(100vh-64px)] lg:flex-col lg:justify-center lg:py-4 xl:py-7"
      >
        {/* Sweeping 16px Pixel-Block Wave Canvas */}
        <canvas
          ref={waveCanvasRef}
          className="pointer-events-none absolute inset-0 z-20 block h-full w-full"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
            <div className="max-w-[660px]">
              <p className="mb-1.5 font-tech text-[11px] font-semibold tracking-[0.14em] text-[#9fb0cf] uppercase">
                ■ 02 / Full Tech Stack &amp; Logos
              </p>
              <WordFillText
                dark
                text="Tools, languages & engines I ship with."
                className="font-display text-[clamp(26px,3.1vw,44px)] font-medium leading-[1.06] tracking-[-0.03em]"
              />
            </div>

            {/* Segmented Category Tab Switcher */}
            <div className="grid w-full shrink-0 grid-cols-2 gap-1 border border-[#2c303a] bg-[#111215] p-1 sm:inline-flex sm:w-auto sm:flex-wrap lg:flex-nowrap">
              {STACK_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === tab.id}
                  onClick={() => handleTab(tab.id)}
                  className={`cursor-pointer whitespace-nowrap px-3 py-1.5 text-center font-tech text-[10.5px] font-medium tracking-[0.06em] uppercase transition-colors sm:px-3.5 sm:text-[11px] ${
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

          {/* Pinned Scroll-Progress Rail (desktop) */}
          <div className="mt-3 hidden items-center justify-between gap-4 lg:flex xl:mt-4">
            <div className="flex shrink-0 items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.08em] text-[#9fb0cf] uppercase">
              <span className="text-white">
                0{safeActiveIdx + 1} / 0{STACK_TABS.length}
              </span>
              <span className="text-[#4a5160]">·</span>
              <span className="text-[#d4ff3e]">{activeGroup.label}</span>
            </div>

            <div className="grid flex-1 max-w-[520px] grid-cols-4 gap-2">
              {STACK_TABS.map((tab, idx) => {
                const segFill = Math.max(
                  0,
                  Math.min(1, scrollProgress * STACK_TABS.length - idx)
                );
                const isActive = idx === safeActiveIdx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTab(tab.id)}
                    aria-label={`Jump to ${tab.label}`}
                    className="group cursor-pointer py-1.5 text-left"
                  >
                    <div
                      className={`h-[3px] w-full overflow-hidden transition-colors ${
                        isActive ? 'bg-[#363d4d]' : 'bg-[#252932] group-hover:bg-[#323846]'
                      }`}
                    >
                      <div
                        className={`h-full transition-[width] duration-150 ${
                          isActive ? 'bg-[#d4ff3e]' : 'bg-[#9fb0cf]'
                        }`}
                        style={{ width: `${(segFill * 100).toFixed(1)}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <span
              className={`shrink-0 font-mono-tech text-[10px] tracking-[0.1em] uppercase transition-colors ${
                safeActiveIdx === STACK_TABS.length - 1 ? 'text-[#d4ff3e]' : 'text-[#8c95a6]'
              }`}
            >
              {safeActiveIdx === STACK_TABS.length - 1
                ? 'All 4 stacks shown · keep scrolling ↓'
                : 'Scroll to cycle stacks ↓'}
            </span>
          </div>

          {/* Interactive Role-Lens Spotlight Bar */}
          <div className="mt-3 flex flex-col gap-2.5 border-y border-[#262626] py-2.5 sm:flex-row sm:items-center sm:justify-between xl:mt-4 xl:py-3">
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
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 xl:mt-4">
            <p className="font-mono-tech text-[11px] tracking-[0.1em] text-[#d4ff3e] uppercase">
              {activeGroup.eyebrow}
            </p>
            <p className="max-w-[640px] text-[13px] leading-snug text-[#a1a1a1] xl:text-[14px]">
              {activeGroup.summary}
            </p>
          </div>

          {/* 5-Column Brand Logo Grid */}
          <div key={`${activeId}-${waveTick}`} className="mt-3.5 space-y-3 xl:mt-5 xl:space-y-4">
            {activeGroup.rows.map((row) => (
              <div key={row.title}>
                <p className="mb-1.5 font-tech text-[10.5px] font-medium tracking-[0.12em] text-[#7a8291] uppercase xl:mb-2">
                  {row.title}
                </p>
                <div className="grid grid-cols-1 border-t border-l border-[#262626] sm:grid-cols-2 lg:grid-cols-5">
                  {row.items.map((item, idx) => {
                    const matched = lens === 'all' || item.roleTags.includes(lens);
                    const inner = (
                      <div
                        className={`ww-cell ww-reveal group flex h-full flex-col justify-between gap-2.5 border-r border-b border-[#262626] p-3.5 transition-colors xl:gap-3.5 xl:p-4 ${
                          lens !== 'all' && matched
                            ? 'bg-[#1a2230] ring-1 ring-inset ring-[#d4ff3e]/55 hover:bg-[#1f293a]'
                            : matched
                            ? 'bg-[#1a1b1f]/75 hover:bg-[#1f232c]'
                            : 'bg-[#151619]/45 opacity-35 hover:opacity-80'
                        }`}
                        style={{ animationDelay: `${idx * 40}ms` }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`flex h-8 w-8 items-center justify-center border bg-[#111216] transition-colors xl:h-9 xl:w-9 ${
                              lens !== 'all' && matched
                                ? 'border-[#d4ff3e]/70'
                                : 'border-[#2e3340] group-hover:border-[#9fb0cf]'
                            }`}
                          >
                            <TechLogo id={item.logoId} className="h-[18px] w-[18px] xl:h-5 xl:w-5" />
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#5c6472] transition-colors group-hover:text-white" />
                        </div>
                        <div>
                          <p className="font-display text-[14.5px] font-medium text-white xl:text-[15.5px]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 font-mono-tech text-[10.5px] text-[#8d96a5] xl:mt-1 xl:text-[11px]">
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
      </div>
    </section>
  );
}
