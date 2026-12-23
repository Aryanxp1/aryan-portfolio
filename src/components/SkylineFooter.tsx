import { useEffect, useRef, useState } from 'react';
import { Award, Code2, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { uiStore } from '../state/uiStore';

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const SKY_COLORS = ['#0A1128', '#0C142E', '#0F1835', '#121C3B', '#16224A'];
const BLDG_COLORS = [null, '#121C3B', '#18254D', '#1E2D58', '#33476F'];
const EDGE_COLORS = [null, '#16224A', '#1F2F5C', '#2A3C6B', '#33476F'];
const WIN_COLORS = [
  '#18254D',
  '#243556',
  '#33476F',
  '#4A5F8C',
  '#6F84AD',
  '#9FB0CF',
  '#C9D5EA',
  '#E6EDF8',
  '#FFFFFF',
];

interface CityWin {
  r: number;
  x: number;
  base: number;
  e: number;
}

interface CityStar {
  x: number;
  r: number;
  b: number;
}

export function SkylineFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [noteInput, setNoteInput] = useState('');
  const [sentFlash, setSentFlash] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    const canvas = canvasRef.current;
    if (!footer || !canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = true;
    let raf = 0;
    let lastDraw = 0;
    const ptr = { mx: -999, my: -999, on: false };

    let state: {
      w: number;
      h: number;
      dpr: number;
      cs: number;
      cols: number;
      ground: number;
      grid: Uint8Array[];
      wins: CityWin[];
      stars: CityStar[];
      baseCanvas: HTMLCanvasElement;
    } | null = null;

    const buildCity = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(280, Math.round(rect.height));
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      const cs = Math.max(4, Math.min(5, Math.floor(h / 75)));
      const cols = Math.ceil(w / cs);
      const rows = Math.ceil(h / cs);
      const ground = rows;

      let seed = 11;
      const rand = () => ((seed = (seed * 16807) % 2147483647), seed / 2147483647);

      const grid: Uint8Array[] = Array.from({ length: rows }, () => new Uint8Array(cols));
      const colFrac = (f: number) => Math.round(cols * f);
      const put = (x: number, y0: number, y1: number, lvl: number) => {
        if (x < 0 || x >= cols) return;
        for (let y = Math.max(0, y0); y < Math.min(rows, y1); y++) {
          if (grid[y][x] < lvl) grid[y][x] = lvl;
        }
      };
      const block = (x0: number, bw: number, bh: number, lvl: number) => {
        for (let x = x0; x < x0 + bw; x++) put(x, ground - bh, ground, lvl);
      };

      // Far skyline (clamp height ratio on tall narrow mobile screens)
      const hScale = w < 640 ? 0.58 : 1;
      for (let x = 0; x < cols; ) {
        const bw = 3 + Math.floor(rand() * 5);
        const bh = Math.round((12 + Math.floor(rand() * 20)) * hScale);
        block(x, bw, bh, 1);
        x += bw + Math.floor(rand() * 2);
      }
      // Mid skyline
      for (let x = 0; x < cols; ) {
        const bw = 4 + Math.floor(rand() * 5);
        const bh = Math.round((6 + Math.floor(rand() * 13)) * hScale);
        block(x, bw, bh, 2);
        x += bw + 1 + Math.floor(rand() * 3);
      }
      // Iconic tapered spires
      const spireA = colFrac(0.42);
      for (let e = 0; e < 38; e++) {
        const hw = Math.max(0, Math.round(6 - (e / 38) * 6));
        for (let x = spireA - hw; x <= spireA + hw; x++) put(x, ground - e - 1, ground - e, 3);
      }
      put(spireA, ground - 45, ground - 38, 3);

      const spireB = colFrac(0.62);
      for (let e = 0; e < 44; e++) {
        const hw = e < 39 ? Math.round(5 - (e / 44) * 1.4) : 2;
        for (let x = spireB - hw; x <= spireB + hw; x++) put(x, ground - e - 1, ground - e, 3);
      }
      block(colFrac(0.51), 7, 29, 3);
      block(colFrac(0.74), 7, 24, 3);
      block(colFrac(0.27), 6, 23, 3);

      // Dome silhouette on left
      const dome = colFrac(0.14);
      for (let x = dome - 16; x <= dome + 16; x++) {
        const dh = Math.round(8 * Math.cos(((x - dome) / 16) * 1.5708));
        put(x, ground - dh, ground, 2);
      }

      // Windows
      const wins: CityWin[] = [];
      for (let r = 1; r < ground - 1; r++) {
        for (let x = 1; x < cols - 1; x++) {
          const v = grid[r][x];
          if (!v) continue;
          const interior = grid[r - 1][x] >= v && grid[r][x - 1] >= v && grid[r][x + 1] >= v;
          if (interior && r % 2 === 0 && x % 2 === 1) {
            wins.push({ r, x, base: rand() < 0.28 ? 3 : rand() < 0.5 ? 2 : 1, e: 0 });
          }
        }
      }

      // Moon exclusion zone keeps moon crisp above the right-hand skyline
      const moonX = colFrac(0.87);
      const moonR = 9;

      // Stars (avoid moon disk)
      const stars: CityStar[] = [];
      for (let i = 0; i < 84; i++) {
        const sx = Math.floor(rand() * cols);
        const sr = Math.floor(rand() * Math.max(4, ground - 28));
        if (!grid[sr][sx] && Math.hypot(sx - moonX, sr - moonR) > 7) {
          stars.push({ x: sx, r: sr, b: rand() });
        }
      }

      // Pre-render Bayer dithered sky + moon + building shells onto offscreen base canvas
      const baseCanvas = document.createElement('canvas');
      baseCanvas.width = canvas.width;
      baseCanvas.height = canvas.height;
      const bctx = baseCanvas.getContext('2d');
      if (bctx) {
        bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        bctx.fillStyle = '#0A1128';
        bctx.fillRect(0, 0, w, h);

        for (let r = 0; r < ground; r++) {
          const t = (r / ground) * (SKY_COLORS.length - 1);
          for (let x = 0; x < cols; x++) {
            if (grid[r][x]) continue;
            const idx = Math.min(
              SKY_COLORS.length - 1,
              Math.floor(t) + ((t % 1) * 16 > BAYER[(r % 4) * 4 + (x % 4)] ? 1 : 0)
            );
            if (idx > 0) {
              bctx.fillStyle = SKY_COLORS[idx];
              bctx.fillRect(x * cs, r * cs, cs - 1, cs - 1);
            }
          }
        }

        // Pixel crescent moon
        for (let ry = -4; ry <= 4; ry++) {
          for (let rx = -4; rx <= 4; rx++) {
            if (rx * rx + ry * ry > 17) continue;
            const lit =
              (rx - 1) * (rx - 1) + (ry + 1) * (ry + 1) < 4 ||
              (rx + 2) * (rx + 2) + (ry - 2) * (ry - 2) < 2
                ? '#9FB0CF'
                : '#C9D5EA';
            bctx.fillStyle = rx * rx + ry * ry > 13 ? '#6F84AD' : lit;
            bctx.fillRect((moonX + rx) * cs, (moonR + ry) * cs, cs - 1, cs - 1);
          }
        }

        for (let r = 0; r < ground; r++) {
          for (let x = 0; x < cols; x++) {
            const lvl = grid[r][x];
            if (!lvl) continue;
            const isEdge = x === cols - 1 || grid[r][x + 1] < lvl;
            const col = isEdge ? EDGE_COLORS[lvl] : BLDG_COLORS[lvl];
            if (col) {
              bctx.fillStyle = col;
              bctx.fillRect(x * cs, r * cs, cs - 1, cs - 1);
            }
          }
        }
      }

      state = { w, h, dpr, cs, cols, ground, grid, wins, stars, baseCanvas };
    };

    const draw = (now: number) => {
      if (!state) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const { cs, cols, ground, wins, stars, baseCanvas } = state;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(baseCanvas, 0, 0);
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

      // Twinkling pixel stars
      stars.forEach((s) => {
        const twinkle = !reduce && Math.sin(now / 420 + s.x) > 0.6;
        ctx.fillStyle = s.b > 0.7 || twinkle ? '#6F84AD' : '#33476F';
        ctx.fillRect(s.x * cs + cs / 3, s.r * cs + cs / 3, Math.max(1.5, cs / 3), Math.max(1.5, cs / 3));
      });

      // Mouse-reactive illuminated windows
      const paths = WIN_COLORS.map(() => new Path2D());
      wins.forEach((win) => {
        if (ptr.on) {
          const dx = (win.x + 0.5) * cs - ptr.mx;
          const dy = (win.r + 0.5) * cs - ptr.my;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) win.e = Math.max(win.e, 1 - dist / 130);
        }
        win.e = win.e > 0.01 ? win.e * (reduce ? 0.5 : 0.94) : 0;
        const idx = Math.min(8, win.base + Math.round(win.e * 6));
        paths[idx].rect(win.x * cs, win.r * cs, cs - 1, cs - 1);
      });
      paths.forEach((p, idx) => {
        ctx.fillStyle = WIN_COLORS[idx];
        ctx.fill(p);
      });

      // Drifting low Bayer fog band
      if (!reduce) {
        const drift = now / 160;
        for (let r = ground - 12; r < ground; r++) {
          const t = (r - (ground - 12)) / 12;
          for (let x = 0; x < cols; x++) {
            const wave = Math.sin((x + drift) * 0.11) * 0.5 + Math.sin((x + drift * 0.6) * 0.047 + r * 0.3) * 0.5;
            const d = t * 0.5 + wave * 0.24;
            if (d * 16 > BAYER[(r % 4) * 4 + (x % 4)] + 4) {
              ctx.fillStyle = d > 0.52 ? 'rgba(51,71,111,0.55)' : 'rgba(36,53,86,0.45)';
              ctx.fillRect(x * cs, r * cs, cs - 1, cs - 1);
            }
          }
        }
      }
    };

    const loop = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
      if (!lastDraw || now - lastDraw > 55) {
        lastDraw = now;
        draw(now);
      }
    };

    const flickerTimer = window.setInterval(() => {
      if (!visible || !state) return;
      for (let i = 0; i < 4; i++) {
        const win = state.wins[Math.floor(Math.random() * state.wins.length)];
        if (win) win.base = win.base >= 3 ? 1 : Math.random() < 0.5 ? 3 : 2;
      }
    }, 180);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      ptr.mx = e.clientX - rect.left;
      ptr.my = e.clientY - rect.top;
      ptr.on = true;
      if (reduce) draw(performance.now());
    };
    const onLeave = () => {
      ptr.on = false;
    };

    buildCity();
    draw(performance.now());
    if (!reduce) raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      buildCity();
      draw(performance.now());
    });
    ro.observe(canvas);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible && !raf && !reduce) raf = requestAnimationFrame(loop);
    });
    io.observe(footer);

    footer.addEventListener('mousemove', onMove);
    footer.addEventListener('mouseleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.clearInterval(flickerTimer);
      ro.disconnect();
      io.disconnect();
      footer.removeEventListener('mousemove', onMove);
      footer.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = noteInput.trim() || 'Opportunity — Aryan Vishwakarma';
    setSentFlash(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}`;
    window.setTimeout(() => setSentFlash(false), 2200);
  };

  return (
    <footer
      ref={footerRef}
      data-polarity="dark"
      className="relative overflow-hidden bg-[#0a1128] text-white"
    >
      {/* Procedural Bayer-Dithered Pixel Skyline Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-16 pb-24 sm:px-8 lg:pt-20 lg:pb-32">
        {/* Top Direct Contact Strip */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-12 lg:flex-row lg:items-center">
          <div>
            <p className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[#9fb0cf] uppercase">
              Direct Signal
            </p>
            <p className="mt-1.5 font-display text-[17px] text-[#e6edf8]">
              Send a quick note or role brief — replies straight from {PROFILE.location}.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="flex w-full max-w-[460px] flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="e.g. SWE Intern 2027 / Systems collab"
              className="flex-1 border border-white/18 bg-[#0c142e]/85 px-4 py-2.5 font-display text-[14px] text-white placeholder:text-[#7c8aa6] backdrop-blur-sm focus:border-[#9fb0cf] focus:outline-none"
              aria-label="Message subject"
            />
            <button
              type="submit"
              className="cursor-pointer bg-white px-5 py-2.5 font-tech text-[11.5px] font-semibold tracking-[0.12em] text-[#0a1128] uppercase transition-opacity hover:opacity-90"
            >
              {sentFlash ? 'Opening Mail…' : 'Send Note'}
            </button>
          </form>
        </div>

        {/* Main 4-Column Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + Award Badge + Socials */}
          <div>
            <div className="flex items-center gap-2.5">
              <svg width="18" height="18" viewBox="0 0 18 18" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="0" y="0" width="5" height="5" fill="#ffffff" />
                <rect x="6.5" y="0" width="5" height="5" fill="#9fb0cf" />
                <rect x="0" y="6.5" width="5" height="5" fill="#9fb0cf" />
                <rect x="6.5" y="6.5" width="5" height="5" fill="#ffffff" />
                <rect x="13" y="6.5" width="5" height="5" fill="#d4ff3e" />
                <rect x="6.5" y="13" width="5" height="5" fill="#6f84ad" />
                <rect x="13" y="13" width="5" height="5" fill="#ffffff" />
              </svg>
              <span className="font-tech text-[15px] font-semibold tracking-[0.14em] uppercase">
                {PROFILE.brandLeft}
                <span className="text-[#9fb0cf]">//</span>
                {PROFILE.brandRight}
              </span>
            </div>

            <p className="mt-4 font-mono-tech text-[11px] tracking-[0.06em] text-[#8ea0bf]">
              © 2026 {PROFILE.fullName.toUpperCase()} ({PROFILE.handle})
              <br />
              {PROFILE.institution} · {PROFILE.timezone}
            </p>

            {/* Achievement Badge (ar_7.png style) */}
            <div className="mt-6 inline-flex items-center gap-3 rounded-sm border border-white/80 bg-white px-4 py-2.5 text-[#0a1128] shadow-lg">
              <Award className="h-5 w-5 shrink-0 text-[#c75b1d]" />
              <div>
                <p className="font-tech text-[9.5px] font-semibold tracking-[0.1em] text-[#5e646b] uppercase">
                  Syntax Siege ’25 · Solo “{PROFILE.alias}”
                </p>
                <p className="font-display text-[13.5px] font-semibold text-[#c75b1d]">
                  2nd Place Overall vs 3-Member Teams
                </p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="mt-7">
              <p className="mb-3 font-tech text-[11px] font-medium tracking-[0.1em] text-[#9fb0cf] uppercase">
                Connect &amp; Profiles
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { icon: Github, href: PROFILE.githubUrl, label: 'GitHub' },
                  { icon: Linkedin, href: PROFILE.linkedinUrl, label: 'LinkedIn' },
                  { icon: Twitter, href: PROFILE.xUrl, label: 'Twitter / X' },
                  { icon: Code2, href: PROFILE.leetcodeUrl, label: 'LeetCode' },
                  { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    className="flex h-9 w-9 items-center justify-center border border-white/18 bg-[#121c3b]/80 text-[#c9d5ea] transition-colors hover:border-white hover:bg-white hover:text-[#0a1128]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <p className="mb-4 font-tech text-[11px] font-semibold tracking-[0.12em] text-[#7f93b8] uppercase">
              Flagship Systems
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#dce5f5]">
              {[
                { name: 'CATIZEN', slug: 'catizen' },
                { name: 'Illuminati', slug: 'illuminati' },
                { name: 'VayuSutra-APIx', slug: 'vayusutra' },
                { name: 'ChimeDrop', slug: 'chimedrop' },
                { name: 'EdgeMed', slug: 'edgemed' },
                { name: 'ImpactTrace', slug: 'impact-trace' },
              ].map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => uiStore.openProject(item.slug)}
                    className="cursor-pointer transition-colors hover:text-[#d4ff3e]"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <p className="mb-4 font-tech text-[11px] font-semibold tracking-[0.12em] text-[#7f93b8] uppercase">
              Extended Builds
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#dce5f5]">
              {[
                { name: 'VeriPR', slug: 'veripr' },
                { name: 'Lockdown (31 SQLite)', slug: 'lockdown' },
                { name: 'FORGE (WAL + CRC32)', slug: 'forge' },
                { name: 'ProofBench', slug: 'proofbench' },
                { name: 'Solva (Ollama ETL)', slug: 'solva' },
                { name: 'ResiliX Chaos Ops', slug: 'resilix' },
              ].map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => uiStore.openProject(item.slug)}
                    className="cursor-pointer transition-colors hover:text-[#d4ff3e]"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <p className="mb-4 font-tech text-[11px] font-semibold tracking-[0.12em] text-[#7f93b8] uppercase">
              Archives &amp; Direct
            </p>
            <ul className="space-y-2.5 text-[14px] text-[#dce5f5]">
              <li>
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:text-[#d4ff3e]">
                  GitHub (38+ Repos)
                </a>
              </li>
              <li>
                <a href={PROFILE.dsaUrl} target="_blank" rel="noreferrer" className="hover:text-[#d4ff3e]">
                  DSA Solutions Archive
                </a>
              </li>
              <li>
                <a href={PROFILE.cfUrl} target="_blank" rel="noreferrer" className="hover:text-[#d4ff3e]">
                  Codeforces Solutions
                </a>
              </li>
              <li>
                <a href={PROFILE.leetcodeUrl} target="_blank" rel="noreferrer" className="hover:text-[#d4ff3e]">
                  LeetCode ({PROFILE.leetcode})
                </a>
              </li>
              <li>
                <a href={PROFILE.legacySiteUrl} target="_blank" rel="noreferrer" className="hover:text-[#d4ff3e]">
                  Legacy Portfolio
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.email}`} className="hover:text-[#d4ff3e]">
                  {PROFILE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
