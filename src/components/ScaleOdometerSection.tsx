import { useEffect, useRef, useState } from 'react';
import { MILESTONES, PROFILE } from '../data/portfolio';
import { WordFillText } from './PixelBitmapText';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function OdometerReel({ digit, active, delay }: { digit: number; active: boolean; delay: number }) {
  return (
    <span className="odometer-reel" aria-hidden="true">
      <span
        className="odometer-strip"
        style={
          {
            '--digit': active ? digit : 0,
            transitionDelay: `${delay}ms`,
          } as React.CSSProperties
        }
      >
        {DIGITS.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </span>
    </span>
  );
}

export function ScaleOdometerSection() {
  const counterRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const targetDigits = [5, 6, 0, 0];

  return (
    <section
      id="achievements"
      data-polarity="light"
      className="bg-grid-light relative scroll-mt-20 border-b border-[#e7ebf0] bg-white py-20 text-[#0a1128] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Scroll Word-Fill Manifesto */}
        <div className="mx-auto max-w-[920px] text-center">
          <p className="mb-4 font-tech text-[11px] font-semibold tracking-[0.14em] text-[#33476f] uppercase">
            ■ 05 / Achievements &amp; Philosophy
          </p>
          <WordFillText
            text={PROFILE.creed}
            className="font-display text-[clamp(30px,4.2vw,54px)] font-medium leading-[1.08] tracking-[-0.03em]"
          />
          <p className="font-note mt-4 text-[24px] text-[#33476f]">
            “{PROFILE.mantra}”
          </p>
        </div>

        {/* Mechanical Rolling Odometer */}
        <div
          ref={counterRef}
          className="mt-14 border border-[#e3e7ee] bg-[#fafbfc] px-6 py-12 text-center sm:py-16"
        >
          <p className="font-mono-tech text-[11px] tracking-[0.12em] text-[#5e646b] uppercase">
            Verified Shipping Output · GitHub ({PROFILE.handle})
          </p>
          <div
            className="mt-4 flex items-center justify-center font-display text-[clamp(64px,11vw,136px)] font-medium leading-none tracking-[-0.04em] text-[#0a1128]"
            aria-label="5,600+ GitHub contributions"
          >
            <OdometerReel digit={targetDigits[0]} active={active} delay={0} />
            <span className="mx-0.5 text-[#9fb0cf]">,</span>
            <OdometerReel digit={targetDigits[1]} active={active} delay={110} />
            <OdometerReel digit={targetDigits[2]} active={active} delay={220} />
            <OdometerReel digit={targetDigits[3]} active={active} delay={330} />
            <span className="ml-1 text-[#33476f]">+</span>
          </div>
          <p className="mx-auto mt-4 max-w-[520px] text-[15px] text-[#5e646b]">
            GitHub contributions across <strong className="text-[#0a1128]">38+ public repositories</strong> — spanning fail-closed AI orchestration, MoSPI CPI econometrics, Rust DSP, and C++20 tooling.
          </p>
        </div>

        {/* 4 Milestone Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((m) => (
            <div
              key={m.title}
              className="flex flex-col justify-between border border-[#e3e7ee] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0a1128] hover:shadow-[0_12px_28px_rgba(10,17,40,0.06)]"
            >
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#33476f] uppercase">
                  {m.tag}
                </p>
                <h3 className="mt-2 font-display text-[19px] font-medium text-[#0a1128]">
                  {m.title}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#33476f]">{m.org}</p>
              </div>
              <p className="mt-4 border-t border-[#eef0f2] pt-3 text-[13px] leading-[1.5] text-[#5e646b]">
                {m.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
