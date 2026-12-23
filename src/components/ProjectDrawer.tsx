import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Github, X } from 'lucide-react';
import { ALL_PROJECTS } from '../data/portfolio';
import { uiStore } from '../state/uiStore';
import {
  CatizenPipelineBoard,
  CatizenRecallGraph,
  IlluminatiChaosGraph,
  VayuSutraCorridorChart,
  VayuSutraCpiGraph,
} from './EngineeringGraphs';

export function ProjectDrawer() {
  const [snap, setSnap] = useState(uiStore.getState());
  const [copied, setCopied] = useState(false);

  useEffect(() => uiStore.subscribe(() => setSnap(uiStore.getState())), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && uiStore.getState().activeProjectSlug) {
        uiStore.openProject(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (snap.activeProjectSlug) {
      document.body.style.overflow = 'hidden';
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = '';
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [snap.activeProjectSlug]);

  const currentIndex = ALL_PROJECTS.findIndex((p) => p.slug === snap.activeProjectSlug);
  const project = currentIndex >= 0 ? ALL_PROJECTS[currentIndex] : undefined;
  if (!project) return null;

  const prevProject = ALL_PROJECTS[(currentIndex - 1 + ALL_PROJECTS.length) % ALL_PROJECTS.length];
  const nextProject = ALL_PROJECTS[(currentIndex + 1) % ALL_PROJECTS.length];

  const copyCli = () => {
    const text = project.cliCommand ?? `git clone ${project.githubUrl}.git`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-black/72 backdrop-blur-sm"
      onClick={() => uiStore.openProject(null)}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} architecture details`}
    >
      <div
        className="flex h-full w-full max-w-[720px] flex-col overflow-y-auto border-l border-[#2c313c] bg-[#121318] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#252831] bg-[#121318]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-[#d4ff3e]" />
            <span className="font-mono-tech text-[11px] tracking-[0.1em] text-[#9fb0cf]">
              {project.code} · {project.year}
            </span>
          </div>
          <button
            type="button"
            onClick={() => uiStore.openProject(null)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#2d323e] bg-[#181920] text-[#b4bcc9] transition-colors hover:border-white hover:text-white"
            aria-label="Close project drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[#9fb0cf] uppercase">
              {project.category} · {project.role}
            </p>
            <h2 className="mt-2 font-display text-[clamp(28px,4vw,40px)] font-medium leading-[1.08] tracking-[-0.03em]">
              {project.name}
            </h2>
            <p className="mt-2 text-[17px] leading-[1.48] text-[#c9d5ea]">{project.headline}</p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white px-4 py-2.5 font-tech text-[11.5px] font-semibold tracking-[0.1em] text-[#0a1128] uppercase transition-opacity hover:opacity-90"
            >
              <Github className="h-4 w-4" /> View Repository
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#3a4254] bg-[#18254d]/60 px-4 py-2.5 font-tech text-[11.5px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:border-[#d4ff3e] hover:text-[#d4ff3e]"
              >
                Live Deployment <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-3 gap-3 border-y border-[#232630] py-5">
            {project.stats.map((st) => (
              <div key={st.label}>
                <p className="font-mono-tech text-[22px] font-semibold text-white">{st.value}</p>
                <p className="mt-0.5 text-[12px] font-medium text-[#9fb0cf]">{st.label}</p>
                <p className="text-[11px] text-[#788091]">{st.note}</p>
              </div>
            ))}
          </div>

          {/* Interactive Graphs if Flagship */}
          {project.graphType === 'catizen' && (
            <div className="space-y-4">
              <CatizenRecallGraph />
              <CatizenPipelineBoard />
            </div>
          )}
          {project.graphType === 'illuminati' && <IlluminatiChaosGraph />}
          {project.graphType === 'vayusutra' && (
            <div className="space-y-4">
              <VayuSutraCpiGraph />
              <VayuSutraCorridorChart />
            </div>
          )}

          {/* Narrative */}
          <div className="space-y-3">
            <h3 className="font-tech text-[11px] font-semibold tracking-[0.14em] text-[#9fb0cf] uppercase">
              Architecture Summary
            </h3>
            <p className="text-[14.5px] leading-[1.68] text-[#b4bac6]">{project.summary}</p>
            <p className="border-l-2 border-[#9fb0cf] pl-4 text-[14px] leading-[1.65] text-[#dce4f2]">
              {project.architectureNote}
            </p>
          </div>

          {/* Verified Highlights */}
          <div>
            <h3 className="mb-3 font-tech text-[11px] font-semibold tracking-[0.14em] text-[#9fb0cf] uppercase">
              Execution Evidence
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li
                  key={h}
                  className="flex items-start gap-3 border border-[#232630] bg-[#16171d] px-4 py-3 text-[13.5px] text-[#e1e6ef]"
                >
                  <span className="font-mono-tech text-[11px] text-[#d4ff3e]">0{i + 1}</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CLI Copy Box */}
          <div className="flex items-center justify-between gap-2 border border-[#282d38] bg-[#0d0e12] px-4 py-3">
            <code className="truncate font-mono-tech text-[11.5px] text-[#9fb0cf]">
              $ {project.cliCommand ?? `git clone ${project.githubUrl}.git`}
            </code>
            <button
              type="button"
              onClick={copyCli}
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-[#2d323e] bg-[#181920] text-[#c9d5ea] hover:border-white hover:text-white"
              aria-label="Copy command"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#d4ff3e]" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[#262a34] bg-[#171920] px-2.5 py-1 font-mono-tech text-[10.5px] text-[#9fb0cf]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Prev / Next Project Switcher */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#232630] pt-5">
            <button
              type="button"
              onClick={() => uiStore.openProject(prevProject.slug)}
              className="group flex cursor-pointer items-center gap-2 border border-[#2a2e38] bg-[#16171d] px-3.5 py-2.5 text-left transition-colors hover:border-[#9fb0cf]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#9fb0cf] group-hover:text-white" />
              <div>
                <p className="font-mono-tech text-[9.5px] text-[#7a8291] uppercase">Previous</p>
                <p className="font-display text-[13px] font-medium text-white">{prevProject.name}</p>
              </div>
            </button>
            <span className="hidden font-mono-tech text-[10.5px] text-[#6d7686] sm:inline">
              {currentIndex + 1} / {ALL_PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => uiStore.openProject(nextProject.slug)}
              className="group flex cursor-pointer items-center gap-2 border border-[#2a2e38] bg-[#16171d] px-3.5 py-2.5 text-right transition-colors hover:border-[#9fb0cf]"
            >
              <div>
                <p className="font-mono-tech text-[9.5px] text-[#7a8291] uppercase">Next</p>
                <p className="font-display text-[13px] font-medium text-white">{nextProject.name}</p>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-[#9fb0cf] group-hover:text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
