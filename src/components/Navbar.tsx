import { useEffect, useState } from 'react';
import { ArrowRight, Command, Github, Menu, Search, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { uiStore } from '../state/uiStore';
import { scrollToSection } from './SmoothScroll';
import { ScrambleText } from './ScrambleText';

const NAV_LINKS = [
  { label: 'About', target: 'about' },
  { label: 'Tech Stack', target: 'stack' },
  { label: 'Projects', target: 'projects' },
  { label: 'Architecture', target: 'journey' },
  { label: 'Achievements', target: 'achievements' },
  { label: 'FAQ', target: 'faq' },
];

export function Navbar() {
  const [snap, setSnap] = useState(uiStore.getState());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTarget, setActiveTarget] = useState<string>('');

  useEffect(() => uiStore.subscribe(() => setSnap(uiStore.getState())), []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-polarity]'));
    const navTargets = NAV_LINKS.map((l) => document.getElementById(l.target)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    let raf = 0;
    const updatePolarity = () => {
      raf = 0;
      const probeY = 64;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const p = sec.dataset.polarity === 'light' ? 'light' : 'dark';
          uiStore.setHeaderTheme(p);
          break;
        }
      }

      const activeProbe = Math.min(260, window.innerHeight * 0.34);
      let current = '';
      for (const el of navTargets) {
        const r = el.getBoundingClientRect();
        if (r.top <= activeProbe && r.bottom > 100) {
          current = el.id;
        }
      }
      setActiveTarget((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updatePolarity);
    };

    updatePolarity();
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

  const isLight = snap.headerTheme === 'light';

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-colors duration-300">
      <div
        className={`border-b backdrop-blur-md transition-colors duration-300 ${
          isLight
            ? 'border-[#e7ebf0] bg-white/92 text-[#0a1128]'
            : 'border-[#262626] bg-[#171717]/92 text-white'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Geometric Pixel Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('top')}
            className="group flex shrink-0 items-center gap-2.5 text-left"
            aria-label="Scroll to top"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" shapeRendering="crispEdges" aria-hidden="true">
              <rect x="0" y="0" width="5" height="5" fill={isLight ? '#0a1128' : '#ffffff'} />
              <rect x="6.5" y="0" width="5" height="5" fill="#9fb0cf" />
              <rect x="0" y="6.5" width="5" height="5" fill="#9fb0cf" />
              <rect x="6.5" y="6.5" width="5" height="5" fill={isLight ? '#0a1128' : '#ffffff'} />
              <rect x="13" y="6.5" width="5" height="5" fill="#d4ff3e" />
              <rect x="6.5" y="13" width="5" height="5" fill={isLight ? '#33476f' : '#6f84ad'} />
              <rect x="13" y="13" width="5" height="5" fill={isLight ? '#0a1128' : '#ffffff'} />
            </svg>
            <span className="font-tech text-[14px] font-semibold tracking-[0.14em] uppercase">
              {PROFILE.brandLeft}
              <span className={isLight ? 'text-[#5e646b]' : 'text-[#9fb0cf]'}>//</span>
              {PROFILE.brandRight}
            </span>
          </button>

          {/* Center Nav */}
          <nav className="hidden items-center gap-6 md:flex lg:gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const active = activeTarget === item.target;
              return (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className={`relative cursor-pointer py-1 font-display text-[13.5px] whitespace-nowrap transition-colors ${
                    active
                      ? isLight
                        ? 'font-medium text-[#0a1128]'
                        : 'font-medium text-white'
                      : isLight
                      ? 'text-[#5e646b] hover:text-[#0a1128]'
                      : 'text-[#a8aeb9] hover:text-white'
                  }`}
                >
                  <ScrambleText text={item.label} />
                  {active && (
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                        isLight ? 'bg-[#0a1128]' : 'bg-[#d4ff3e]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => uiStore.setCommandOpen(true)}
              className={`hidden cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 transition-colors lg:flex ${
                isLight
                  ? 'border-[#d7dde6] bg-[#f7f8fa] text-[#33476f] hover:border-[#0a1128] hover:text-[#0a1128]'
                  : 'border-[#2f333c] bg-[#1c1c1e] text-[#a1a1a1] hover:border-[#9fb0cf] hover:text-white'
              }`}
              aria-label="Open command palette"
            >
              <Search className="h-3.5 w-3.5" />
              <kbd className="inline-flex items-center gap-0.5 font-mono-tech text-[10.5px] leading-none">
                <Command className="h-3 w-3" />
                <span>K</span>
              </kbd>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={`hidden items-center gap-1.5 border px-2.5 py-1.5 font-mono-tech text-[11px] transition-colors sm:flex ${
                isLight
                  ? 'border-[#d7dde6] text-[#0a1128] hover:border-[#0a1128]'
                  : 'border-[#2e323b] text-[#e5e7eb] hover:border-[#9fb0cf]'
              }`}
              aria-label="GitHub repositories"
            >
              <Github className="h-3.5 w-3.5" />
              <span>{PROFILE.repoCount}</span>
            </a>

            <button
              type="button"
              onClick={() => uiStore.toggleMuted()}
              className={`flex h-8 w-8 cursor-pointer items-center justify-center border transition-colors ${
                isLight
                  ? 'border-[#d7dde6] text-[#33476f] hover:border-[#0a1128]'
                  : 'border-[#2e323b] text-[#a1a1a1] hover:border-[#9fb0cf] hover:text-white'
              }`}
              aria-label={snap.muted ? 'Enable UI sound' : 'Mute UI sound'}
              title={snap.muted ? 'Enable subtle UI sound' : 'Mute UI sound'}
            >
              {snap.muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>

            <a
              href={`mailto:${PROFILE.email}?subject=Opportunity%20%E2%80%94%20Aryan%20Vishwakarma`}
              className={`hidden items-center gap-1.5 px-4 py-2 font-tech text-[11.5px] font-semibold tracking-[0.12em] uppercase transition-opacity hover:opacity-90 sm:inline-flex ${
                isLight ? 'bg-[#0a1128] text-white' : 'bg-white text-[#111113]'
              }`}
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className={`flex h-8 w-8 cursor-pointer items-center justify-center border md:hidden ${
                isLight ? 'border-[#d7dde6] text-[#0a1128]' : 'border-[#2e323b] text-white'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Announcement Ribbon with Agentrail Neon-Lime NEW pill */}
      <div
        className={`border-b transition-colors duration-300 ${
          isLight
            ? 'border-[#e7ebf0] bg-[#f7f8fa]/95 text-[#33476f]'
            : 'border-[#232326] bg-[#141416]/95 text-[#c8cdd8]'
        }`}
      >
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-center gap-2.5 px-4 text-[12px]">
          <span className="inline-flex shrink-0 items-center bg-[#d4ff3e] px-1.5 py-0.5 font-tech text-[10px] font-bold tracking-[0.08em] text-[#0a1128]">
            {PROFILE.announcement.pill}
          </span>
          <span className="truncate font-display">
            {PROFILE.announcement.text}
          </span>
          <button
            type="button"
            onClick={() => uiStore.openProject(PROFILE.announcement.targetSlug)}
            className={`hidden shrink-0 cursor-pointer items-center gap-1 font-medium underline underline-offset-4 transition-opacity hover:opacity-80 sm:inline-flex ${
              isLight ? 'text-[#0a1128]' : 'text-white'
            }`}
          >
            {PROFILE.announcement.cta}
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`border-b px-5 py-4 md:hidden ${
            isLight
              ? 'border-[#e7ebf0] bg-white text-[#0a1128]'
              : 'border-[#262626] bg-[#141416] text-white'
          }`}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleNav(item.target)}
                className="cursor-pointer border-b border-current/10 py-1.5 text-left font-tech text-[13px] tracking-[0.08em] uppercase"
              >
                {item.label}
              </button>
            ))}
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  uiStore.setCommandOpen(true);
                }}
                className={`flex-1 border px-3 py-2 font-mono-tech text-[11px] ${
                  isLight ? 'border-[#d7dde6]' : 'border-[#2e323b]'
                }`}
              >
                <span className="inline-flex items-center justify-center gap-1.5">
                  <Command className="h-3 w-3" />
                  <span>K · Quick Jump</span>
                </span>
              </button>
              <a
                href={`mailto:${PROFILE.email}`}
                className={`flex-1 px-3 py-2 text-center font-tech text-[11.5px] font-semibold tracking-[0.1em] uppercase ${
                  isLight ? 'bg-[#0a1128] text-white' : 'bg-white text-[#111113]'
                }`}
              >
                Email Aryan
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
