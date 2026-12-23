import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Search, Terminal, Volume2, VolumeX, X } from 'lucide-react';
import { ALL_PROJECTS, PROFILE } from '../data/portfolio';
import { uiStore } from '../state/uiStore';
import { scrollToSection } from './SmoothScroll';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
}

export function CommandPalette() {
  const [snap, setSnap] = useState(uiStore.getState());
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => uiStore.subscribe(() => setSnap(uiStore.getState())), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        uiStore.setCommandOpen(!uiStore.getState().commandOpen);
      } else if (e.key === 'Escape' && uiStore.getState().commandOpen) {
        uiStore.setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (snap.commandOpen) {
      setQuery('');
      setCursor(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [snap.commandOpen]);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: 'nav-top', group: 'Navigate', label: 'Hero & Pixel Constellation', hint: 'Top', action: () => scrollToSection('top') },
      { id: 'nav-about', group: 'Navigate', label: 'About, Education & Honors', hint: 'Profile', action: () => scrollToSection('about') },
      { id: 'nav-stack', group: 'Navigate', label: 'Full Tech Stack & Role Lens', hint: 'Logos', action: () => scrollToSection('stack') },
      { id: 'nav-projects', group: 'Navigate', label: 'Interactive Projects Deck', hint: 'Work', action: () => scrollToSection('projects') },
      { id: 'nav-bound', group: 'Navigate', label: 'Isometric Failure Boundaries', hint: 'Voxel', action: () => scrollToSection('boundaries') },
      { id: 'nav-journey', group: 'Navigate', label: '6-Stage Architecture Journey', hint: 'Canvas', action: () => scrollToSection('journey') },
      { id: 'nav-cap', group: 'Navigate', label: '7px Dot-Matrix Bento Grid', hint: 'Planes', action: () => scrollToSection('capabilities') },
      { id: 'nav-ach', group: 'Navigate', label: 'Achievements & Operating Philosophy', hint: 'Honors', action: () => scrollToSection('achievements') },
      { id: 'nav-faq', group: 'Navigate', label: 'Questions & Answers', hint: 'FAQ', action: () => scrollToSection('faq') },
    ];

    const projectItems: CommandItem[] = ALL_PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'Systems',
      label: `${p.name} — ${p.role}`,
      hint: p.badge,
      action: () => uiStore.openProject(p.slug),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
        },
      },
      {
        id: 'act-sound',
        group: 'Actions',
        label: snap.muted ? 'Enable UI Sound Synthesizer' : 'Mute UI Sound Synthesizer',
        hint: snap.muted ? 'Off' : 'On',
        action: () => uiStore.toggleMuted(),
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub Profile (Aryanxp1)',
        hint: 'External',
        action: () => window.open(PROFILE.githubUrl, '_blank', 'noreferrer'),
      },
      {
        id: 'act-x',
        group: 'Actions',
        label: 'Open X Profile (Aryanxp1)',
        hint: 'External',
        action: () => window.open(PROFILE.xUrl, '_blank', 'noreferrer'),
      },
    ];

    const all = [...projectItems, ...navItems, ...actionItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q)
    );
  }, [query, snap.muted]);

  if (!snap.commandOpen) return null;

  const execute = (item: CommandItem) => {
    uiStore.setCommandOpen(false);
    item.action();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/72 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={() => uiStore.setCommandOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
    >
      <div
        className="w-full max-w-[600px] overflow-hidden border border-[#323846] bg-[#121318] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#262a34] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#9fb0cf]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setCursor((c) => Math.min(items.length - 1, c + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setCursor((c) => Math.max(0, c - 1));
              } else if (e.key === 'Enter' && items[cursor]) {
                execute(items[cursor]);
              }
            }}
            placeholder="Jump to a system, section, or action..."
            className="flex-1 bg-transparent font-display text-[14.5px] text-white placeholder:text-[#6f7787] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => uiStore.setCommandOpen(false)}
            className="cursor-pointer border border-[#2d323e] p-1 text-[#8d96a5] hover:text-white"
            aria-label="Close command palette"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto py-2">
          {items.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono-tech text-[12px] text-[#7a8291]">
              No matching systems or commands.
            </p>
          ) : (
            items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setCursor(idx)}
                onClick={() => execute(item)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors ${
                  idx === cursor ? 'bg-[#1c2333] text-white' : 'text-[#b6bcc8]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  {item.group === 'Systems' ? (
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-[#9fb0cf]" />
                  ) : item.id === 'act-sound' ? (
                    snap.muted ? (
                      <VolumeX className="h-3.5 w-3.5 shrink-0 text-[#9fb0cf]" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#d4ff3e]" />
                    )
                  ) : item.id === 'act-email' ? (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-[#9fb0cf]" />
                  ) : (
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9fb0cf]" />
                  )}
                  <span className="truncate font-display text-[13.5px]">{item.label}</span>
                </div>
                <span className="shrink-0 font-mono-tech text-[10px] tracking-[0.06em] text-[#7f899c] uppercase">
                  {item.hint}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
