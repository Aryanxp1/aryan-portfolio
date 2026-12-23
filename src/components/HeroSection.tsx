import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Layers,
  Linkedin,
  Terminal,
  Twitter,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, HERO_TECH_LOGOS, PROFILE } from '../data/portfolio';
import { uiStore } from '../state/uiStore';
import { scrollToSection } from './SmoothScroll';
import { TechLogo } from './TechLogos';
import {
  CatizenPipelineBoard,
  CatizenRecallGraph,
  IlluminatiChaosGraph,
  VayuSutraCpiGraph,
} from './EngineeringGraphs';

interface HeroDot {
  x: number;
  y: number;
  size: number;
  tone: number;
  phase: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

const PIN_CALLOUTS = [
  { label: 'AI AGENTS · CATIZEN', slug: 'catizen', rx: 0.72, ry: 0.14, lx: 0.63, ly: 0.37 },
  { label: 'SYSTEMS · RUST & C++20', slug: 'chimedrop', rx: 0.22, ry: 0.76, lx: 0.35, ly: 0.59 },
  { label: '2ND SOLO · SYNTAX SIEGE', slug: 'illuminati', rx: 0.74, ry: 0.87, lx: 0.6, ly: 0.67 },
];

const CATEGORIES = ['All', 'AI & Reliability', 'Low-Level Cores', 'Econometrics & Data'] as const;

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [deckSlug, setDeckSlug] = useState<string>('catizen');
  const [deckFilter, setDeckFilter] = useState<string>('');
  const [deckCategory, setDeckCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredDeckProjects = useMemo(() => {
    const q = deckFilter.trim().toLowerCase();
    return FLAGSHIP_PROJECTS.filter((p) => {
      const catOk = deckCategory === 'All' || p.category === deckCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [deckFilter, deckCategory]);

  // Auto-select first matching project whenever filter hides the active one
  useEffect(() => {
    if (
      filteredDeckProjects.length > 0 &&
      !filteredDeckProjects.some((p) => p.slug === deckSlug)
    ) {
      setDeckSlug(filteredDeckProjects[0].slug);
    }
  }, [filteredDeckProjects, deckSlug]);

  const activeProject =
    filteredDeckProjects.find((p) => p.slug === deckSlug) ??
    filteredDeckProjects[0] ??
    FLAGSHIP_PROJECTS[0];

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1600);
  };

  // Interactive Hero Pixel-Dot Matrix Sculpture
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: HeroDot[] = [];
    let pointer = { x: -999, y: -999, active: false };
    let visible = true;
    let raf = 0;

    const buildDots = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(240, Math.round(rect.width));
      height = Math.max(240, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const cell = width < 480 ? 9 : 8;
      const cols = Math.floor(width / cell);
      const rows = Math.floor(height / cell);
      const cx = width * 0.52;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.42;

      const built: HeroDot[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const px = c * cell + cell * 0.5;
          const py = r * cell + cell * 0.5;
          const nx = (px - cx) / radius;
          const ny = (py - cy) / radius;
          const dist = Math.hypot(nx, ny);
          const manhattan = Math.abs(nx) + Math.abs(ny);

          const inOuterDiamond = manhattan < 1.06 && manhattan > 0.72;
          const inCore = dist < 0.54;
          const inTopWing =
            Math.abs(nx + 0.1) < 0.9 && ny < -0.15 && ny > -0.82 && Math.abs(nx * 1.1 + ny) < 0.66;
          const inDiagCut = Math.abs(nx - ny * 0.75) < 0.085 && dist < 0.85;
          const inCornerNode =
            Math.hypot(nx + 0.58, ny - 0.34) < 0.2 ||
            Math.hypot(nx - 0.6, ny + 0.22) < 0.16;
          const isCircuitBand = (r % 5 === 0 || c % 6 === 0) && dist < 0.96 && !inDiagCut;
          const inOrbital = dist > 0.85 && dist < 0.95 && (r + c) % 2 === 0;

          let tone = 0;
          if (inCore && !inDiagCut) {
            const stripe = Math.sin(nx * 11 + ny * 9) * 0.5 + 0.5;
            if (stripe > 0.24 || dist < 0.26) tone = dist < 0.25 ? 1 : 0.78;
          } else if (inCornerNode) {
            tone = 0.88;
          } else if (inOuterDiamond && !inDiagCut) {
            tone = 0.62;
          } else if (inTopWing) {
            tone = 0.52;
          } else if (inOrbital) {
            tone = 0.45;
          } else if (isCircuitBand && dist > 0.54) {
            tone = 0.24;
          }

          if (tone <= 0.1) continue;

          built.push({
            x: px,
            y: py,
            size: tone > 0.8 ? cell * 0.62 : tone > 0.5 ? cell * 0.54 : cell * 0.42,
            tone,
            phase: (r * 0.31 + c * 0.27) % (Math.PI * 2),
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
          });
        }
      }
      dots = built;
    };

    const draw = (time: number) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const t = time * 0.001;
      const scanBandY = ((t * 54) % (height + 160)) - 80;

      // Connector lines for callout pins
      PIN_CALLOUTS.forEach((pin) => {
        const x1 = pin.rx * width;
        const y1 = pin.ry * height;
        const x2 = pin.lx * width;
        const y2 = pin.ly * height;
        ctx.strokeStyle = 'rgba(159, 176, 207, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x1, y2);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.fillStyle = '#9fb0cf';
        ctx.fillRect(x2 - 2.5, y2 - 2.5, 5, 5);
      });

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (!reduce) {
          let fx = -d.ox * 0.09;
          let fy = -d.oy * 0.09;
          if (pointer.active) {
            const dx = d.x + d.ox - pointer.x;
            const dy = d.y + d.oy - pointer.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < 115) {
              const force = (1 - dist / 115) ** 1.7 * 4.8;
              fx += (dx / dist) * force;
              fy += (dy / dist) * force;
            }
          }
          d.vx = (d.vx + fx) * 0.84;
          d.vy = (d.vy + fy) * 0.84;
          d.ox += d.vx;
          d.oy += d.vy;
        }

        const px = d.x + d.ox;
        const py = d.y + d.oy;
        const wave = reduce ? 0 : Math.sin(t * 1.9 + d.phase) * 0.14;
        const bandBoost = Math.max(0, 1 - Math.abs(py - scanBandY) / 52) * 0.35;
        const ptrBoost = pointer.active
          ? Math.max(0, 1 - Math.hypot(px - pointer.x, py - pointer.y) / 130) * 0.55
          : 0;

        const alpha = Math.min(1, Math.max(0.14, d.tone * 0.86 + wave + bandBoost + ptrBoost));
        const sz = d.size + ptrBoost * 1.8;

        if (ptrBoost > 0.25) {
          ctx.fillStyle = `rgba(212, 255, 62, ${alpha.toFixed(2)})`;
        } else if (d.tone > 0.82) {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        } else if (d.tone > 0.5) {
          ctx.fillStyle = `rgba(182, 198, 224, ${alpha.toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(111, 132, 173, ${alpha.toFixed(2)})`;
        }
        ctx.fillRect(px - sz * 0.5, py - sz * 0.5, sz, sz);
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

    buildDots();
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(() => {
      buildDots();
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
      { threshold: 0.02 }
    );
    io.observe(canvas);

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const rulerTicks = [120, 240, 360, 480, 600];

  return (
    <section
      id="top"
      data-polarity="dark"
      className="relative overflow-x-clip bg-[#171717] pt-[100px] text-white"
    >
      {/* Subtle architectural grid background */}
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-55" />

      {/* Clean Left Margin Pixel Ruler (xl+ only, no crossing scanline) */}
      <div
        className="pointer-events-none absolute top-[100px] left-0 z-10 hidden h-[680px] w-12 flex-col border-r border-white/[0.06] xl:flex"
        aria-hidden="true"
      >
        <div className="px-2 pt-3 font-mono-tech text-[9px] tracking-[0.06em] text-[#6d7686]">
          000
        </div>
        {rulerTicks.map((tick) => (
          <div
            key={tick}
            className="absolute left-0 flex w-full items-center gap-1 pl-2"
            style={{ top: `${tick}px` }}
          >
            <span className="font-mono-tech text-[8.5px] text-white/22">{tick}</span>
            <span className="ml-auto h-px w-2 bg-white/16" />
          </div>
        ))}
      </div>

      {/* Hero Split Stage */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-5 pt-10 pb-14 sm:px-8 xl:pl-20 lg:pt-14 lg:pb-16">
        <div className="mb-5 flex flex-wrap items-center gap-2 font-mono-tech text-[11px] tracking-[0.12em] text-[#9fb0cf] uppercase">
          <span className="h-1.5 w-1.5 bg-[#d4ff3e]" />
          <span>Open for 2027 SWE &amp; AI Systems Roles · {PROFILE.institution}</span>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8">
          {/* Left Portfolio Copy Column */}
          <div>
            <h1 className="font-display text-[clamp(44px,5.3vw,76px)] font-semibold leading-[1.01] tracking-[-0.04em] text-white">
              {PROFILE.fullName}
            </h1>
            <p className="mt-3 font-display text-[clamp(21px,2.4vw,33px)] font-normal leading-[1.2] tracking-[-0.025em] text-[#9fb0cf]">
              AI Systems, Econometrics &amp; Low-Level Engineer.
            </p>

            <p className="mt-4 max-w-[560px] font-display text-[clamp(15px,1.15vw,17px)] leading-[1.58] text-[#a6acb8]">
              B.Tech Computer Science student at{' '}
              <span className="text-white">MMMUT Gorakhpur</span> building fail-closed AI
              agents, MoSPI CPI-24 pipelines, and zero-dependency Rust &amp; C++20 cores.{' '}
              <span className="text-[#dce4f2]">2nd Place Solo — Syntax Siege ’25</span> with
              38+ open-source repositories.
            </p>

            {/* Primary Portfolio CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex cursor-pointer items-center gap-2 bg-white px-5 py-2.5 font-tech text-[11.5px] font-semibold tracking-[0.1em] text-[#0a1128] uppercase transition-opacity hover:opacity-90"
              >
                Explore Projects <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#323846] bg-[#1a1b20] px-4 py-2.5 font-tech text-[11.5px] font-medium tracking-[0.1em] text-white uppercase transition-colors hover:border-[#9fb0cf]"
              >
                About &amp; Experience
              </button>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 border border-[#2a2e38] bg-[#121317] px-3 py-2.5 font-mono-tech text-[11px] text-[#c9d5ea] transition-colors hover:border-[#9fb0cf] hover:text-white"
                title="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#d4ff3e]" />
                    <span className="text-[#d4ff3e]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#9fb0cf]" />
                    <span className="hidden sm:inline">{PROFILE.email}</span>
                    <span className="sm:hidden">Copy email</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Profiles */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {[
                { icon: Github, label: 'GitHub', href: PROFILE.githubUrl },
                { icon: Linkedin, label: 'LinkedIn', href: PROFILE.linkedinUrl },
                { icon: Twitter, label: 'Twitter / X', href: PROFILE.xUrl },
                { icon: Code2, label: 'LeetCode', href: PROFILE.leetcodeUrl },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#282c36] bg-[#14151a] px-2.5 py-1.5 font-mono-tech text-[11px] text-[#a1a1a1] transition-colors hover:border-[#9fb0cf] hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>

            {/* Core Tech Stack Logos Row */}
            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-tech text-[10.5px] font-semibold tracking-[0.14em] text-[#7f899c] uppercase">
                  Core Tech Stack
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('stack')}
                  className="cursor-pointer font-mono-tech text-[10.5px] text-[#9fb0cf] hover:text-[#d4ff3e]"
                >
                  View all 30+ logos →
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {HERO_TECH_LOGOS.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => scrollToSection('stack')}
                    title={item.name}
                    className="group flex cursor-pointer items-center gap-2 border border-[#2a2d36] bg-[#14151a] px-2.5 py-1.5 transition-colors hover:border-[#9fb0cf] hover:bg-[#1c202a]"
                  >
                    <TechLogo id={item.logoId} className="h-4 w-4 shrink-0" />
                    <span className="font-mono-tech text-[11px] text-[#d5dbe6] group-hover:text-white">
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Interactive Pixel-Dot Sculpture Canvas */}
          <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[460px]">
            <canvas
              ref={canvasRef}
              className="block h-full w-full cursor-crosshair"
              aria-label="Interactive pixel-dot architecture constellation"
            />
            {PIN_CALLOUTS.map((pin) => (
              <button
                key={pin.slug}
                type="button"
                onClick={() => uiStore.openProject(pin.slug)}
                style={{
                  left: `${pin.rx * 100}%`,
                  top: `${pin.ry * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute hidden cursor-pointer items-center gap-1.5 border border-[#323846] bg-[#101114]/94 px-2.5 py-1.5 font-mono-tech text-[10px] whitespace-nowrap text-[#e6edf8] shadow-xl backdrop-blur-sm transition-colors hover:border-[#d4ff3e] hover:text-white sm:flex"
              >
                <span className="h-1.5 w-1.5 bg-[#9fb0cf]" />
                {pin.label}
              </button>
            ))}
          </div>
        </div>

        {/* Lower Hero — Interactive Projects Command Deck */}
        <div id="projects" className="mt-16 scroll-mt-28 lg:mt-20">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[#9fb0cf] uppercase">
                ■ Featured Projects
              </p>
              <h2 className="mt-1 font-display text-[clamp(26px,3.2vw,38px)] font-medium tracking-[-0.03em] text-white">
                Interactive Engineering Deck
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDeckCategory(cat)}
                  className={`cursor-pointer border px-3 py-1.5 font-tech text-[10.5px] tracking-[0.06em] uppercase transition-colors ${
                    deckCategory === cat
                      ? 'border-white bg-white text-[#0a1128]'
                      : 'border-[#2c313d] bg-[#14151a] text-[#9aa1ac] hover:border-[#9fb0cf] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-hidden border border-[#262626] bg-[#111215] shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
            {/* Window Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#23252c] bg-[#16171b] px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#8d96a5]">
                <span className="h-2 w-2 bg-[#d4ff3e]" />
                <span className="text-white/90">ARYAN.DECK</span>
                <span className="hidden text-white/30 sm:inline">//</span>
                <span className="hidden sm:inline">{activeProject.code}</span>
              </div>
              <div className="flex items-center gap-3 font-mono-tech text-[10.5px] text-[#8a93a6]">
                <span className="hidden sm:inline">{PROFILE.timezone}</span>
                <button
                  type="button"
                  onClick={() => uiStore.openProject(activeProject.slug)}
                  className="flex cursor-pointer items-center gap-1 text-[#9fb0cf] hover:text-white"
                >
                  Expand Drawer <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Deck Body */}
            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr]">
              {/* Left Deck Sidebar */}
              <aside className="border-b border-[#23252c] bg-[#141519] p-3 lg:border-r lg:border-b-0">
                <div className="mb-3 flex items-center gap-2 px-2 py-1.5 font-tech text-[10px] tracking-[0.14em] text-[#6e7787] uppercase">
                  <Layers className="h-3 w-3" />
                  <span>Projects ({filteredDeckProjects.length})</span>
                </div>
                <div className="flex flex-row gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                  {filteredDeckProjects.length === 0 ? (
                    <div className="px-3 py-4 text-[12px] text-[#8d96a5]">
                      <p>No matches.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setDeckFilter('');
                          setDeckCategory('All');
                        }}
                        className="mt-2 cursor-pointer font-mono-tech text-[10.5px] text-[#d4ff3e] underline"
                      >
                        Reset filter
                      </button>
                    </div>
                  ) : (
                    filteredDeckProjects.map((proj) => {
                      const isActive = proj.slug === activeProject.slug;
                      return (
                        <button
                          key={proj.slug}
                          type="button"
                          onClick={() => setDeckSlug(proj.slug)}
                          className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left transition-colors ${
                            isActive
                              ? 'border-[#3d4d6b] bg-[#1b2231] text-white'
                              : 'border-transparent text-[#9aa1ac] hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <span className="font-display text-[13px] font-medium whitespace-nowrap">
                            {proj.name}
                          </span>
                          <span
                            className={`font-mono-tech text-[9.5px] ${
                              isActive ? 'text-[#d4ff3e]' : 'text-[#6e7787]'
                            }`}
                          >
                            {proj.badge}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </aside>

              {/* Right Workspace Canvas */}
              <div className="p-5 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-1 items-center gap-2.5 border border-[#2a2d36] bg-[#18191e] px-3.5 py-2.5">
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-[#9fb0cf]" />
                    <input
                      type="text"
                      value={deckFilter}
                      onChange={(e) => setDeckFilter(e.target.value)}
                      placeholder="/ filter projects by stack (rust, c++20, bifrost, cpi...)"
                      className="w-full bg-transparent font-mono-tech text-[12px] text-white placeholder:text-[#666e7d] focus:outline-none"
                      aria-label="Filter command deck projects"
                    />
                    {deckFilter && (
                      <button
                        type="button"
                        onClick={() => setDeckFilter('')}
                        className="cursor-pointer font-mono-tech text-[10px] text-[#9fb0cf] hover:text-white"
                      >
                        CLR
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#2f333c] bg-[#1a1b20] px-3 py-2 font-tech text-[11px] tracking-[0.08em] text-[#e6edf8] uppercase transition-colors hover:border-[#9fb0cf]"
                    >
                      <Github className="h-3.5 w-3.5" /> Source
                    </a>
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-white px-3 py-2 font-tech text-[11px] font-semibold tracking-[0.08em] text-[#0a1128] uppercase transition-opacity hover:opacity-90"
                      >
                        Live Demo <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#262932] bg-[#16181e] px-2.5 py-1 font-mono-tech text-[10.5px] text-[#9fb0cf]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Content Split */}
                <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[0.92fr_1.08fr]">
                  <div className="flex flex-col justify-between gap-4 border border-[#23252c] bg-[#15161b] p-5">
                    <div>
                      <p className="font-tech text-[10px] tracking-[0.14em] text-[#9fb0cf] uppercase">
                        {activeProject.role} · {activeProject.year}
                      </p>
                      <h3 className="mt-2 font-display text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                        {activeProject.headline}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.6] text-[#a1a1a1]">
                        {activeProject.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 border-t border-[#23252c] pt-4">
                      {activeProject.stats.map((st) => (
                        <div key={st.label}>
                          <p className="font-mono-tech text-[18px] font-semibold text-white">
                            {st.value}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#8d96a5]">{st.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Embedded Telemetry Graph */}
                  <div className="min-h-[260px]">
                    {activeProject.graphType === 'catizen' && <CatizenRecallGraph />}
                    {activeProject.graphType === 'illuminati' && <IlluminatiChaosGraph />}
                    {activeProject.graphType === 'vayusutra' && <VayuSutraCpiGraph />}
                    {!activeProject.graphType && (
                      <div className="flex h-full flex-col justify-between border border-[#262626] bg-[#111216] p-5">
                        <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#9fb0cf]">
                          <span>{activeProject.code} // EXECUTION PROOF</span>
                          <span className="text-[#d4ff3e]">{activeProject.badge}</span>
                        </div>
                        <div className="my-4 space-y-2.5">
                          {activeProject.highlights.map((h, i) => (
                            <div
                              key={h}
                              className="flex items-start gap-2.5 border-b border-white/[0.06] pb-2.5 text-[13px] text-[#d5dbe6] last:border-b-0"
                            >
                              <span className="mt-0.5 font-mono-tech text-[10px] text-[#9fb0cf]">
                                0{i + 1}
                              </span>
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                        {activeProject.cliCommand && (
                          <div className="border border-[#262932] bg-[#0c0d10] px-3 py-2 font-mono-tech text-[11px] text-[#9fb0cf]">
                            $ {activeProject.cliCommand}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {activeProject.slug === 'catizen' && (
                  <div className="mt-4">
                    <CatizenPipelineBoard />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
