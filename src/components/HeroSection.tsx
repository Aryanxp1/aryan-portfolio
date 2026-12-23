import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
import { HeroSideRails } from './HeroSideRails';
import { ScrambleText } from './ScrambleText';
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
  ix: number;
  iy: number;
  ia0: number;
}

interface ClickPing {
  x: number;
  y: number;
  t: number;
  log: string;
}

interface TrailPixel {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  dec: number;
  s: number;
}

const PING_LOGS = [
  'catizen.verify() → sha256 ok',
  'bifrost.failover → 118ms p95',
  'chimedrop.encode → 299 LOC',
  'edgemed.sqlcipher → 77/77 ok',
  'vayusutra.cpi24 → −41% noise',
  'impact-trace → 0 runtime deps',
];

const PIN_CALLOUTS = [
  {
    labels: ['AI AGENTS · CATIZEN', 'RECALL@5 · 93.3%', 'SHA-256 · VERIFIED'],
    slug: 'catizen',
    rx: 0.72,
    ry: 0.14,
    lx: 0.63,
    ly: 0.37,
  },
  {
    labels: ['SYSTEMS · RUST & C++20', 'CHIMEDROP · 299 LOC', '0 EXTERNAL CRATES'],
    slug: 'chimedrop',
    rx: 0.22,
    ry: 0.76,
    lx: 0.35,
    ly: 0.59,
  },
  {
    labels: ['2ND SOLO · SYNTAX SIEGE', 'BIFROST · 118ms p95', '12/12 ARS CHAOS'],
    slug: 'illuminati',
    rx: 0.74,
    ry: 0.87,
    lx: 0.6,
    ly: 0.67,
  },
];

const CATEGORIES = ['All', 'AI & Reliability', 'Low-Level Cores', 'Econometrics & Data'] as const;

export function HeroSection() {
  const heroStageRef = useRef<HTMLDivElement>(null);
  const trailCanvasRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const deckFrameRef = useRef<HTMLDivElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [pinCycle, setPinCycle] = useState(0);
  const [deckSlug, setDeckSlug] = useState<string>('catizen');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setPinCycle((c) => c + 1), 4600);
    return () => window.clearInterval(id);
  }, []);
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

  // Interactive Hero Pixel-Dot Matrix Sculpture (Swirl-in assembly + Click-to-ping shockwaves)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: HeroDot[] = [];
    let pings: ClickPing[] = [];
    let pingCounter = 0;
    let pointer = { x: -999, y: -999, active: false };
    let visible = true;
    let raf = 0;
    const t0 = performance.now();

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

          const phase = (r * 0.31 + c * 0.27) % (Math.PI * 2);
          const ang = Math.sin(px * 0.011) * 2.2 + Math.cos(py * 0.013) * 2.2 + 1.2;
          const scatter = cell * (8 + 16 * ((phase / 6.28 + Math.sin(px * 0.03 + py * 0.02) * 0.5 + 0.5) % 1));

          built.push({
            x: px,
            y: py,
            size: tone > 0.8 ? cell * 0.62 : tone > 0.5 ? cell * 0.54 : cell * 0.42,
            tone,
            phase,
            ox: 0,
            oy: 0,
            vx: 0,
            vy: 0,
            ix: Math.cos(ang) * scatter,
            iy: Math.sin(ang) * scatter,
            ia0: 80 + ((px / width) * 0.6 + (py / height) * 0.25) * 650,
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
      pings = pings.filter((pg) => time - pg.t < 1800);

      // Connector lines + expanding radar square pulses at anchor nodes
      PIN_CALLOUTS.forEach((pin, idx) => {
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

        if (!reduce) {
          const ringP = ((time + idx * 900) % 2800) / 2800;
          const rSize = 4 + ringP * 14;
          ctx.strokeStyle = `rgba(159, 176, 207, ${((1 - ringP) * 0.5).toFixed(3)})`;
          ctx.strokeRect(x2 - rSize, y2 - rSize, rSize * 2, rSize * 2);
        }

        ctx.fillStyle = '#9fb0cf';
        ctx.fillRect(x2 - 2.5, y2 - 2.5, 5, 5);
      });

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let introEase = 1;
        let sx = d.x;
        let sy = d.y;

        if (!reduce) {
          const m = Math.max(0, Math.min(1, (time - t0 - d.ia0) / 980));
          introEase = m >= 1 ? 1 : 1 - Math.pow(2, -10 * m);
          if (introEase < 1) {
            const swirl = Math.sin(Math.PI * introEase) * 26;
            const len = Math.hypot(d.ix, d.iy) || 1;
            sx += d.ix * (1 - introEase) - (d.iy / len) * swirl;
            sy += d.iy * (1 - introEase) + (d.ix / len) * swirl;
          }

          let fx = -d.ox * 0.09;
          let fy = -d.oy * 0.09;
          if (pointer.active) {
            const dx = sx + d.ox - pointer.x;
            const dy = sy + d.oy - pointer.y;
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

        let px = sx + d.ox;
        let py = sy + d.oy;
        let pingFlash = 0;

        for (let k = 0; k < pings.length; k++) {
          const pg = pings[k];
          const age = (time - pg.t) / 1000;
          const ringR = age * 460;
          const dist = Math.hypot(px - pg.x, py - pg.y) || 1;
          const hit = Math.max(0, 1 - Math.abs(dist - ringR) / 28) * (1 - age / 1.8);
          if (hit > 0) {
            pingFlash = Math.max(pingFlash, hit);
            px += ((px - pg.x) / dist) * hit * 9;
            py += ((py - pg.y) / dist) * hit * 9;
          }
        }

        const wave = reduce ? 0 : Math.sin(t * 1.9 + d.phase) * 0.14;
        const bandBoost = Math.max(0, 1 - Math.abs(py - scanBandY) / 52) * 0.35;
        const ptrBoost = pointer.active
          ? Math.max(0, 1 - Math.hypot(px - pointer.x, py - pointer.y) / 130) * 0.55
          : 0;

        const alpha = Math.min(
          1,
          Math.max(0.14, d.tone * 0.86 + wave + bandBoost + ptrBoost + pingFlash * 0.5) *
            (0.25 + 0.75 * introEase)
        );
        const sz = d.size + ptrBoost * 1.8 + pingFlash * 2.1;

        if (pingFlash > 0.36) {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        } else if (ptrBoost > 0.25) {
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

      // Draw rising click-ping telemetry chips
      if (pings.length > 0) {
        ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
        ctx.textBaseline = 'middle';
        pings.forEach((pg) => {
          const p = Math.min(1, (time - pg.t) / 1800);
          const a = Math.max(0, 1 - p);
          const tw = ctx.measureText(pg.log).width + 18;
          const bx = Math.max(8, Math.min(width - tw - 8, pg.x + 12));
          const by = Math.max(12, pg.y - 26 - p * 44);
          ctx.globalAlpha = a;
          ctx.fillStyle = 'rgba(10, 11, 14, 0.92)';
          ctx.fillRect(bx, by, tw, 24);
          ctx.strokeStyle = 'rgba(159, 176, 207, 0.45)';
          ctx.strokeRect(bx + 0.5, by + 0.5, tw - 1, 23);
          ctx.fillStyle = '#d4ff3e';
          ctx.fillRect(bx + 7, by + 9.5, 4, 4);
          ctx.fillStyle = '#e6edf8';
          ctx.fillText(pg.log, bx + 16, by + 12.5);
        });
        ctx.globalAlpha = 1;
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
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pings.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        t: performance.now(),
        log: PING_LOGS[pingCounter++ % PING_LOGS.length],
      });
      if (reduce) draw(performance.now());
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
    canvas.addEventListener('click', onClick);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onClick);
    };
  }, []);

  // Agentrail-style 8px-snapped pointer pixel-trail background canvas
  useEffect(() => {
    const stage = heroStageRef.current;
    const canvas = trailCanvasRef.current;
    if (!stage || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let lastPt: { x: number; y: number } | null = null;
    let trail: TrailPixel[] = [];
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      w = Math.max(200, Math.round(rect.width));
      h = Math.max(200, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const draw = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      trail = trail.filter((p) => (p.life -= p.dec) > 0);
      for (let i = 0; i < trail.length; i++) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.93;
        p.vy *= 0.93;
        const sz = Math.max(1.5, 5.6 * p.s * (0.35 + 0.65 * p.life));
        const gx = Math.round(p.x / 8) * 8;
        const gy = Math.round(p.y / 8) * 8;
        ctx.globalAlpha = Math.min(1, p.life * 1.2) * 0.62;
        ctx.fillStyle =
          p.life > 0.78 ? '#FFFFFF' : p.life > 0.5 ? '#C9D5EA' : p.life > 0.25 ? '#9FB0CF' : '#4A5F8C';
        ctx.fillRect(gx - sz * 0.5, gy - sz * 0.5, sz, sz);
      }
      ctx.globalAlpha = 1;

      if (visible && trail.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (lastPt) {
        const dx = x - lastPt.x;
        const dy = y - lastPt.y;
        const dist = Math.hypot(dx, dy);
        const count = Math.min(8, Math.floor(dist / 9));
        for (let i = 0; i < count; i++) {
          const u = count > 0 ? i / count : 0;
          const sp = 0.4 + Math.random() * 1.1;
          trail.push({
            x: lastPt.x + dx * u + (Math.random() - 0.5) * 14,
            y: lastPt.y + dy * u + (Math.random() - 0.5) * 14,
            vx: (dx / (dist || 1)) * sp + (Math.random() - 0.5) * 0.6,
            vy: (dy / (dist || 1)) * sp + (Math.random() - 0.5) * 0.6,
            life: 1,
            dec: 0.018 + Math.random() * 0.022,
            s: 0.55 + Math.random() * 0.45,
          });
        }
        if (trail.length > 260) trail.splice(0, trail.length - 260);
        if (!raf && visible) raf = requestAnimationFrame(draw);
      }
      lastPt = { x, y };
    };

    const onLeave = () => {
      lastPt = null;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    });
    io.observe(stage);

    stage.addEventListener('pointermove', onMove, { passive: true });
    stage.addEventListener('pointerleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  // Scroll-driven 3D perspective deck reveal (agentrail nl-dash inspired)
  useEffect(() => {
    const el = deckFrameRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      el,
      { rotateX: 11, scale: 0.955, y: 34, transformPerspective: 1200 },
      {
        rotateX: 0,
        scale: 1,
        y: 0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          end: 'top 42%',
          scrub: 0.45,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="top"
      data-polarity="dark"
      className="relative overflow-x-clip bg-[#171717] pt-[100px] text-white"
    >
      {/* Subtle architectural grid background */}
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-55" />

      {/* Hero Split Stage Wrapper — side rails frame strictly around the split stage */}
      <div className="relative">
        <HeroSideRails />

        <div
          ref={heroStageRef}
          className="relative z-20 mx-auto max-w-[1440px] px-5 pt-10 pb-12 sm:px-8 lg:px-16 xl:px-20 lg:pt-14 lg:pb-12"
        >
          <canvas
            ref={trailCanvasRef}
            className="pointer-events-none absolute inset-0 -z-10 block h-full w-full"
            aria-hidden="true"
          />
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

            {/* Core Tech Stack Logos Row (agentrail overlapping fan-out hover lift) */}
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
              <div className="nl-hstack flex flex-wrap items-center">
                {HERO_TECH_LOGOS.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => scrollToSection('stack')}
                    title={item.name}
                    aria-label={item.name}
                    style={{ zIndex: 10 + (HERO_TECH_LOGOS.length - idx) }}
                    className="nl-ht group relative flex h-10 w-10 cursor-pointer items-center justify-center border border-[#2f3441] bg-[#14151a] shadow-[0_0_0_3px_#171717] transition-all duration-300 hover:z-30 hover:-translate-y-1.5 hover:border-[#d4ff3e] hover:bg-[#1c2230]"
                  >
                    <TechLogo id={item.logoId} className="h-5 w-5 shrink-0" />
                    <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 translate-y-1 bg-white px-2 py-0.5 font-mono-tech text-[10px] font-semibold whitespace-nowrap text-[#0a1128] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.name}
                    </span>
                  </button>
                ))}
                <span className="ml-3 font-mono-tech text-[11px] text-[#7c8596]">
                  +23 more tools
                </span>
              </div>
            </div>
          </div>

          {/* Right Interactive Pixel-Dot Sculpture Canvas */}
          <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[460px]">
            <canvas
              ref={canvasRef}
              className="block h-full w-full cursor-crosshair"
              aria-label="Interactive pixel-dot architecture constellation — click to send ping"
            />
            <span className="pointer-events-none absolute right-2 bottom-1 font-mono-tech text-[9.5px] tracking-[0.06em] text-[#6d7686]">
              click constellation to ping
            </span>
            {PIN_CALLOUTS.map((pin, idx) => {
              const activeText = pin.labels[(pinCycle + idx) % pin.labels.length];
              return (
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
                  <span className="animate-subtle-pulse h-1.5 w-1.5 bg-[#9fb0cf]" />
                  <ScrambleText text={activeText} />
                </button>
              );
            })}
          </div>
        </div>
        </div>
      </div>

      {/* Lower Hero — Interactive Projects Command Deck */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-5 pt-12 pb-16 sm:px-8 lg:px-16 xl:px-20 lg:pt-16 lg:pb-20">
        <div id="projects" className="scroll-mt-28">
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

          <div
            ref={deckFrameRef}
            className="relative overflow-visible"
            style={{ transformOrigin: '50% 100%', willChange: 'transform' }}
          >
            {/* Architectural frame corner markers */}
            <span className="pointer-events-none absolute -top-1 -left-1 z-10 h-3.5 w-3.5 border-t border-l border-[#9fb0cf]/65" aria-hidden="true" />
            <span className="pointer-events-none absolute -top-1 -right-1 z-10 h-3.5 w-3.5 border-t border-r border-[#9fb0cf]/65" aria-hidden="true" />
            <span className="pointer-events-none absolute -bottom-1 -left-1 z-10 h-3.5 w-3.5 border-b border-l border-[#9fb0cf]/65" aria-hidden="true" />
            <span className="pointer-events-none absolute -right-1 -bottom-1 z-10 h-3.5 w-3.5 border-r border-b border-[#9fb0cf]/65" aria-hidden="true" />

            <div className="overflow-hidden border border-[#262626] bg-[#111215] shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
              {/* Window Top Bar with subtle light sweep */}
              <div className="nl-deck-shimmer flex flex-wrap items-center justify-between gap-2 border-b border-[#23252c] bg-[#16171b] px-4 py-2.5">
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
      </div>
    </section>
  );
}
