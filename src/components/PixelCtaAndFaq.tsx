import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { FAQ_ITEMS, PROFILE } from '../data/portfolio';
import { PixelBitmapText } from './PixelBitmapText';

function PixelToggleIcon({ open }: { open: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" shapeRendering="crispEdges" aria-hidden="true">
      {/* horizontal bar */}
      {[0, 3, 6, 9, 12].map((x) => (
        <rect key={`h-${x}`} x={x} y="6" width="2.2" height="2.2" fill="#0a1128" />
      ))}
      {/* vertical bar when closed */}
      {!open &&
        [0, 3, 9, 12].map((y) => (
          <rect key={`v-${y}`} x="6" y={y} width="2.2" height="2.2" fill="#33476f" />
        ))}
    </svg>
  );
}

export function PixelCtaAndFaq() {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      {/* Monumental Pixel Stat CTA Band (ar_6.png inspired) */}
      <section
        data-polarity="light"
        className="border-b border-[#e7ebf0] bg-white py-20 text-center text-[#0a1128] lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-tech text-[11px] font-semibold tracking-[0.16em] text-[#33476f] uppercase">
            <span className="h-1.5 w-1.5 bg-[#0a1128]" />
            Execution-Verified Engineering
          </p>

          <div className="mt-6 flex flex-wrap items-end justify-center gap-4">
            <PixelBitmapText
              value="0%"
              cellSize={10}
              gap={2.5}
              color="#0a1128"
              accentColor="#33476f"
              ariaLabel="Zero percent false claims"
            />
            <span className="mb-2 font-display text-[clamp(22px,2.4vw,30px)] font-light text-[#6c7580]">
              / false claims
            </span>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${PROFILE.email}?subject=Opportunity%20%E2%80%94%20Aryan%20Vishwakarma`}
              className="inline-flex items-center gap-2.5 bg-[#0a1128] px-6 py-3.5 font-display text-[15px] font-medium text-white transition-opacity hover:opacity-90"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" />
            </a>

            <div className="flex items-center gap-3 border border-[#d7dde6] bg-[#fafbfc] px-4 py-2.5">
              <span className="font-mono-tech text-[12px] text-[#33476f]">$</span>
              <span className="font-mono-tech text-[12.5px] text-[#0a1128]">{PROFILE.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex h-7 w-7 cursor-pointer items-center justify-center border border-[#d7dde6] bg-white text-[#33476f] transition-colors hover:border-[#0a1128] hover:text-[#0a1128]"
                aria-label="Copy email address"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>

          <p className="mt-4 text-[13.5px] text-[#5e646b]">
            Open for 2027 SWE, AI Systems &amp; Data Engineering roles ·{' '}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#0a1128] underline underline-offset-4 hover:text-[#33476f]"
            >
              Explore 38+ open repos →
            </a>
          </p>
        </div>
      </section>

      {/* Clean 2-Column FAQ Accordion */}
      <section
        id="faq"
        data-polarity="light"
        className="scroll-mt-28 bg-white py-20 text-[#0a1128] lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.78fr_1.22fr]">
            <div>
              <h2 className="font-display text-[clamp(38px,4.8vw,60px)] font-medium leading-[1.02] tracking-[-0.035em] text-[#0a1128]">
                Questions,
                <span className="block text-[#8a93a6]">answered.</span>
              </h2>
              <p className="mt-4 max-w-[340px] text-[15px] leading-[1.6] text-[#5e646b]">
                Everything you need to know about how I architect, verify, and ship systems.
              </p>
            </div>

            <div className="border-t border-[#e3e7ee]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.question} className="border-b border-[#e3e7ee]">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#33476f]"
                    >
                      <span className="font-display text-[17px] font-medium text-[#0a1128]">
                        {item.question}
                      </span>
                      <span className="shrink-0">
                        <PixelToggleIcon open={isOpen} />
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[680px] pb-6 text-[15px] leading-[1.65] text-[#5e646b]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
