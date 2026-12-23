import { useState } from 'react';
import { ArrowUpRight, Award, GraduationCap, Mail, MapPin } from 'lucide-react';
import { COMPETITIVE_PROFILES, EDUCATION_AND_ROLES, PROFILE } from '../data/portfolio';
import { WordFillText } from './PixelBitmapText';
import { TechLogo } from './TechLogos';
import { scrollToSection } from './SmoothScroll';

const HONORS = [
  { year: '2025', title: '2nd Place Overall — Syntax Siege ’25', meta: 'Solo (“Aizen-x”) vs 3-member teams · CDC MMMUT' },
  { year: '2026', title: 'Code Olympics Winter — Sprint Lane', meta: 'ChimeDrop · 299-LOC zero-crate Rust codec' },
  { year: '2026', title: 'Smart India Hackathon (SIH26056)', meta: 'VayuSutra-APIx · MoSPI CPI 2024 airfare platform' },
  { year: '2026', title: 'Global AI Hackathon — Bifrost × Tavily', meta: 'Illuminati & ProofBench · 12/12 ARS chaos suites' },
  { year: '2026', title: 'Cloudinary × Google Gemini Hackathon', meta: 'Satowa · Multimodal evidence intelligence' },
];

export function AboutExperienceSection() {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="about"
      data-polarity="light"
      className="bg-grid-light scroll-mt-20 border-b border-[#e7ebf0] bg-white py-20 text-[#0a1128] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mb-12 max-w-[740px]">
          <p className="mb-3 font-tech text-[11px] font-semibold tracking-[0.14em] text-[#33476f] uppercase">
            ■ 01 / About, Education &amp; Track Record
          </p>
          <WordFillText
            text="First-principles engineer focused on systems that hold."
            className="font-display text-[clamp(32px,4.2vw,52px)] font-medium leading-[1.06] tracking-[-0.03em]"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.76fr_1.24fr]">
          {/* Left Identity Card */}
          <div className="flex flex-col justify-between gap-6 border border-[#dfe5ee] bg-[#fafbfc] p-6 sm:p-7">
            <div>
              <div className="flex items-center gap-4">
                {avatarFailed ? (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#0a1128] bg-[#0a1128] font-tech text-[20px] font-bold text-white">
                    AV
                  </div>
                ) : (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.fullName}
                    onError={() => setAvatarFailed(true)}
                    className="h-16 w-16 shrink-0 border border-[#cfd6e2] object-cover"
                  />
                )}
                <div>
                  <h3 className="font-display text-[22px] font-semibold leading-tight text-[#0a1128]">
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-0.5 font-mono-tech text-[11.5px] text-[#33476f]">
                    @{PROFILE.handle} · CP: {PROFILE.leetcode}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#5e646b]">
                    <MapPin className="h-3 w-3" /> {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-[#e7ebf0] pt-5">
                <p className="font-display text-[15px] leading-[1.65] text-[#454c57]">
                  I build across the full engineering boundary — from autonomous AI pipelines
                  and econometric price indices to zero-dependency Rust and C++20 tools. Every
                  system I ship is measured, tested, and built to stay durable under failure.
                </p>
                <blockquote className="border-l-2 border-[#0a1128] pl-3.5 text-[14px] font-medium text-[#0a1128]">
                  “{PROFILE.creed}”
                </blockquote>
                <p className="font-note text-[22px] text-[#33476f]">“{PROFILE.mantra}”</p>
              </div>
            </div>

            <div className="space-y-4 border-t border-[#e7ebf0] pt-5">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <p className="font-display text-[24px] font-semibold text-[#0a1128]">38+</p>
                  <p className="text-[11.5px] text-[#5e646b]">Public Repos</p>
                </div>
                <div>
                  <p className="font-display text-[24px] font-semibold text-[#0a1128]">5.6k+</p>
                  <p className="text-[11.5px] text-[#5e646b]">Contributions</p>
                </div>
                <div>
                  <p className="font-display text-[24px] font-semibold text-[#0a1128]">2nd</p>
                  <p className="text-[11.5px] text-[#5e646b]">Syntax Siege</p>
                </div>
              </div>
              <a
                href={`mailto:${PROFILE.email}?subject=Opportunity%20%E2%80%94%20Aryan%20Vishwakarma`}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#0a1128] px-4 py-3 font-tech text-[11.5px] font-semibold tracking-[0.1em] text-white uppercase transition-opacity hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" /> Reach out directly
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('stack')}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 border border-[#cfd6e2] bg-white px-4 py-2.5 font-tech text-[11px] font-medium tracking-[0.1em] text-[#0a1128] uppercase transition-colors hover:border-[#0a1128]"
              >
                Inspect Tech Stack <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Right Education, Roles & Honors */}
          <div className="flex flex-col gap-5">
            {/* Education & Roles Timeline */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {EDUCATION_AND_ROLES.map((item) => (
                <div
                  key={item.title}
                  className="group relative flex flex-col justify-between border border-[#e3e7ee] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a1128] hover:shadow-[0_14px_30px_rgba(10,17,40,0.06)]"
                >
                  <span className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l border-[#33476f]/45 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  <span className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r border-b border-[#33476f]/45 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] font-semibold tracking-[0.1em] text-[#33476f] uppercase">
                        {item.kind}
                      </span>
                      <GraduationCap className="h-3.5 w-3.5 text-[#8a93a6]" />
                    </div>
                    <p className="mt-2 font-mono-tech text-[10.5px] text-[#6d7686]">
                      {item.period}
                    </p>
                    <h4 className="mt-1.5 font-display text-[17px] font-semibold leading-snug text-[#0a1128]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-[12.5px] font-medium text-[#33476f]">{item.org}</p>
                    <p className="mt-2.5 text-[13px] leading-[1.55] text-[#5e646b]">
                      {item.summary}
                    </p>
                  </div>
                  <ul className="mt-4 space-y-1.5 border-t border-[#eef0f2] pt-3 text-[11.5px] text-[#4c5460]">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#33476f]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Hackathons & Honors Table */}
            <div className="border border-[#e3e7ee] bg-white p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 font-tech text-[11px] font-semibold tracking-[0.14em] text-[#33476f] uppercase">
                <Award className="h-4 w-4" />
                <span>Competitions, Hackathons &amp; Recognition</span>
              </div>
              <div className="divide-y divide-[#eef0f2]">
                {HONORS.map((h) => (
                  <div
                    key={h.title}
                    className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-[11px] font-semibold text-[#33476f]">
                        {h.year}
                      </span>
                      <span className="font-display text-[15px] font-medium text-[#0a1128]">
                        {h.title}
                      </span>
                    </div>
                    <span className="text-[12.5px] text-[#5e646b]">{h.meta}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Competitive Programming Profiles with Real Logos */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {COMPETITIVE_PROFILES.map((cp) => (
                <a
                  key={cp.name}
                  href={cp.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 border border-[#e3e7ee] bg-[#fafbfc] px-4 py-3.5 transition-colors hover:border-[#0a1128] hover:bg-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center border border-[#d7dde6] bg-[#14151a]">
                      <TechLogo id={cp.logoId} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-[14.5px] font-semibold text-[#0a1128]">
                        {cp.name}
                      </p>
                      <p className="font-mono-tech text-[10.5px] text-[#5e646b]">
                        {cp.handle} · {cp.detail}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8a93a6] group-hover:text-[#0a1128]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
