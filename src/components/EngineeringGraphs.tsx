/** Crisp telemetry SVG graphs restyled for the Agentrail #171717 / #0a1128 / #9fb0cf palette */

export function CatizenPipelineBoard() {
  const stages = [
    { id: '01', name: 'REDACT', sub: 'Secrets & PII' },
    { id: '02', name: 'BM25 + VEC', sub: 'L0–L3 Memory' },
    { id: '03', name: 'CI GATE', sub: 'Deterministic' },
    { id: '04', name: 'PATCH', sub: 'Bounded Diff' },
    { id: '05', name: 'AUDIT', sub: 'SHA-256 Proof', active: true },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden border border-[#262626] bg-[#111216] p-5 text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 88% 15%, rgba(159,176,207,0.18), transparent 60%)',
        }}
      />
      <div className="relative flex items-center justify-between font-mono-tech text-[10px] tracking-[0.08em] text-[#a1a1a1]">
        <span>CATIZEN // 5-STAGE ORCHESTRATOR</span>
        <span className="flex items-center gap-1.5 text-[#d4ff3e]">
          <span className="h-1.5 w-1.5 bg-[#d4ff3e]" />
          0% FALSE CLAIMS
        </span>
      </div>

      <div className="relative my-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {stages.map((st, idx) => (
          <div key={st.id} className="relative flex flex-col">
            <div
              className={`flex h-full flex-col justify-between border px-3 py-3.5 ${
                st.active
                  ? 'border-[#9fb0cf] bg-[#18254d]/70 shadow-[0_0_24px_rgba(159,176,207,0.18)]'
                  : 'border-[#262626] bg-[#17181d]'
              }`}
            >
              <span className="font-mono-tech text-[9px] text-[#7a8291]">{st.id}</span>
              <span className="mt-2 font-tech text-[11px] font-semibold tracking-[0.06em] text-white">
                {st.name}
              </span>
              <span className="mt-0.5 text-[10px] text-[#9aa1ac]">{st.sub}</span>
            </div>
            {idx < stages.length - 1 && (
              <svg
                className="pointer-events-none absolute -right-2 top-1/2 hidden h-2.5 w-2.5 -translate-y-1/2 sm:block"
                viewBox="0 0 10 10"
                fill="none"
                aria-hidden="true"
              >
                <path d="M1 5H9M6 2L9 5L6 8" stroke="#9fb0cf" strokeOpacity="0.65" strokeWidth="1.2" />
              </svg>
            )}
          </div>
        ))}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-[#262626] pt-3 font-mono-tech text-[10px] text-[#8d96a5]">
        <span>INDEXED: 270+ FIXES</span>
        <span>RECALL@5: 93.3%</span>
        <span className="text-[#c9d5ea]">CHECKS: 9/9 PASS</span>
      </div>
    </div>
  );
}

export function CatizenRecallGraph() {
  const xs = [54, 106, 158, 212, 268, 326];
  const labels = ['1', '2', '3', '5', '8', '10'];
  const yOf = (val: number) => 176 - ((val - 40) / 60) * 124;

  const bm25 = [51, 61, 68, 74.2, 79, 82];
  const dense = [56, 67, 74, 81.4, 86, 88.5];
  const hybrid = [66, 78, 86.5, 93.3, 96.4, 97.8];
  const poly = (arr: number[]) => arr.map((v, i) => `${xs[i]},${yOf(v).toFixed(1)}`).join(' ');

  return (
    <div className="flex h-full w-full flex-col justify-between border border-[#262626] bg-[#111216] p-5 text-white">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#9fb0cf]">
            Retrieval Evaluation · 270+ Fixes
          </p>
          <p className="mt-0.5 font-display text-[17px] font-medium tracking-[-0.02em]">
            Recall@K Benchmark
          </p>
        </div>
        <span className="border border-[#9fb0cf]/40 bg-[#18254d] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#e6edf8]">
          93.3% @ K=5
        </span>
      </div>

      <svg viewBox="0 0 360 220" className="mt-3 h-auto w-full" aria-label="CATIZEN Recall@K chart">
        {[40, 60, 80, 100].map((tick) => {
          const y = yOf(tick);
          return (
            <g key={tick}>
              <line x1="44" y1={y} x2="334" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              <text
                x="38"
                y={y + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fill="#8a93a6"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        <line
          x1={xs[3]}
          y1={yOf(100)}
          x2={xs[3]}
          y2={yOf(40)}
          stroke="#9fb0cf"
          strokeOpacity="0.35"
          strokeDasharray="3 3"
        />

        <polygon
          points={`${xs[0]},${yOf(40)} ${poly(hybrid)} ${xs[xs.length - 1]},${yOf(40)}`}
          fill="rgba(159,176,207,0.14)"
        />
        <polyline points={poly(bm25)} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" strokeDasharray="4 3" />
        <polyline points={poly(dense)} fill="none" stroke="#6f84ad" strokeWidth="1.8" />
        <polyline points={poly(hybrid)} fill="none" stroke="#ffffff" strokeWidth="2.4" />

        {hybrid.map((v, i) => (
          <rect
            key={i}
            x={xs[i] - (i === 3 ? 4 : 2.5)}
            y={yOf(v) - (i === 3 ? 4 : 2.5)}
            width={i === 3 ? 8 : 5}
            height={i === 3 ? 8 : 5}
            fill={i === 3 ? '#d4ff3e' : '#9fb0cf'}
            stroke="#111216"
            strokeWidth="1.2"
          />
        ))}

        <text
          x={xs[3]}
          y={yOf(93.3) - 10}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill="#d4ff3e"
          fontFamily="JetBrains Mono, monospace"
        >
          93.3%
        </text>

        {labels.map((lbl, i) => (
          <text
            key={lbl}
            x={xs[i]}
            y="196"
            textAnchor="middle"
            fontSize="9.5"
            fill="#8a93a6"
            fontFamily="JetBrains Mono, monospace"
          >
            K={lbl}
          </text>
        ))}

        <g transform="translate(46, 212)">
          <line x1="0" y1="-3" x2="14" y2="-3" stroke="#ffffff" strokeWidth="2.2" />
          <text x="19" y="0" fontSize="9" fill="#e6edf8" fontFamily="Outfit, sans-serif">
            Hybrid L0–L3
          </text>
          <line x1="94" y1="-3" x2="108" y2="-3" stroke="#6f84ad" strokeWidth="1.8" />
          <text x="113" y="0" fontSize="9" fill="#9fb0cf" fontFamily="Outfit, sans-serif">
            Dense Vector
          </text>
          <line x1="186" y1="-3" x2="200" y2="-3" stroke="rgba(255,255,255,0.34)" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="205" y="0" fontSize="9" fill="#8a93a6" fontFamily="Outfit, sans-serif">
            BM25 Lexical
          </text>
        </g>
      </svg>
    </div>
  );
}

export function IlluminatiChaosGraph() {
  const pts = [0, 8, 16, 22, 26, 30, 34, 38, 44, 52, 60];
  const xOf = (t: number) => 48 + (t / 60) * 408;
  const yOf = (ms: number) => 172 - (ms / 560) * 130;

  const unprotected = [92, 98, 95, 102, 420, 482, 468, 440, 290, 148, 108];
  const bifrost = [90, 96, 94, 104, 168, 118, 112, 108, 104, 98, 95];
  const poly = (arr: number[]) => arr.map((v, i) => `${xOf(pts[i]).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');

  return (
    <div className="flex h-full w-full flex-col justify-between border border-[#262626] bg-[#111216] p-5 text-white">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#9fb0cf]">
            Illuminati · Bifrost × Tavily · ARS
          </p>
          <p className="mt-0.5 font-display text-[17px] font-medium tracking-[-0.02em]">
            Chaos Failover p95 Latency
          </p>
        </div>
        <span className="border border-[#9fb0cf]/40 bg-[#18254d] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#d4ff3e]">
          12/12 ARS PASS
        </span>
      </div>

      <svg viewBox="0 0 480 218" className="mt-3 h-auto w-full" aria-label="Illuminati Chaos Failover Latency Chart">
        <rect
          x={xOf(22)}
          y={yOf(560)}
          width={xOf(38) - xOf(22)}
          height={yOf(0) - yOf(560)}
          fill="rgba(214, 69, 69, 0.14)"
        />
        <line x1={xOf(22)} y1={yOf(560)} x2={xOf(22)} y2={yOf(0)} stroke="rgba(214,69,69,0.55)" strokeDasharray="3 3" />
        <line x1={xOf(38)} y1={yOf(560)} x2={xOf(38)} y2={yOf(0)} stroke="rgba(214,69,69,0.55)" strokeDasharray="3 3" />
        <text
          x={(xOf(22) + xOf(38)) / 2}
          y={yOf(560) + 13}
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          fill="#ff9292"
          fontFamily="JetBrains Mono, monospace"
        >
          503 / 429 FAULT
        </text>

        {[0, 150, 300, 450].map((ms) => {
          const y = yOf(ms);
          return (
            <g key={ms}>
              <line x1="48" y1={y} x2="456" y2={y} stroke="rgba(255,255,255,0.08)" />
              <text
                x="41"
                y={y + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fill="#8a93a6"
                fontFamily="JetBrains Mono, monospace"
              >
                {ms}ms
              </text>
            </g>
          );
        })}

        <polygon
          points={`${xOf(0)},${yOf(0)} ${poly(bifrost)} ${xOf(60)},${yOf(0)}`}
          fill="rgba(159,176,207,0.16)"
        />
        <polyline points={poly(unprotected)} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.6" strokeDasharray="5 4" />
        <polyline points={poly(bifrost)} fill="none" stroke="#9fb0cf" strokeWidth="2.5" />

        <rect x={xOf(30) - 3} y={yOf(482) - 3} width="6" height="6" fill="#ff9292" />
        <text x={xOf(38) + 8} y={yOf(482) + 4} fontSize="9" fill="#c9ced8" fontFamily="JetBrains Mono, monospace">
          ← 482ms timeout
        </text>

        <rect x={xOf(30) - 4} y={yOf(118) - 4} width="8" height="8" fill="#d4ff3e" stroke="#111216" strokeWidth="1.2" />
        <text x={xOf(30) + 10} y={yOf(118) + 14} fontSize="9.5" fontWeight="700" fill="#d4ff3e" fontFamily="JetBrains Mono, monospace">
          118ms failover
        </text>

        {[0, 15, 30, 45, 60].map((t) => (
          <text
            key={t}
            x={xOf(t)}
            y="192"
            textAnchor="middle"
            fontSize="9.5"
            fill="#8a93a6"
            fontFamily="JetBrains Mono, monospace"
          >
            {t}s
          </text>
        ))}

        <g transform="translate(48, 211)">
          <line x1="0" y1="-3" x2="16" y2="-3" stroke="#9fb0cf" strokeWidth="2.4" />
          <text x="22" y="0" fontSize="9.5" fill="#fff" fontFamily="Outfit, sans-serif">
            Bifrost Auto-Failover (0 dropped turns)
          </text>
          <line x1="230" y1="-3" x2="246" y2="-3" stroke="rgba(255,255,255,0.34)" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="252" y="0" fontSize="9.5" fill="#8a93a6" fontFamily="Outfit, sans-serif">
            Single-Provider Primary
          </text>
        </g>
      </svg>
    </div>
  );
}

export function VayuSutraCpiGraph() {
  const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const xOf = (i: number) => 48 + (i / 11) * 408;
  const yOf = (val: number) => 172 - ((val - 95) / 60) * 130;

  const naive = [100, 102, 108, 119, 134, 151, 142, 124, 112, 138, 149, 131];
  const jevons = [100, 101.4, 103.8, 107.2, 112.1, 119.0, 115.6, 109.2, 105.5, 113.8, 118.2, 112.0];
  const poly = (arr: number[]) => arr.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');

  return (
    <div className="flex h-full w-full flex-col justify-between border border-[#262626] bg-[#111216] p-5 text-white">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-tech text-[10px] uppercase tracking-[0.12em] text-[#9fb0cf]">
            VayuSutra-APIx · SIH26056 · MoSPI CPI 2024
          </p>
          <p className="mt-0.5 font-display text-[17px] font-medium tracking-[-0.02em]">
            Jevons + Laspeyres vs Naive Mean
          </p>
        </div>
        <span className="border border-[#9fb0cf]/40 bg-[#18254d] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#e6edf8]">
          −41% Distortion
        </span>
      </div>

      <svg viewBox="0 0 480 218" className="mt-3 h-auto w-full" aria-label="VayuSutra CPI Index Comparison Chart">
        {[100, 115, 130, 145].map((tick) => {
          const y = yOf(tick);
          return (
            <g key={tick}>
              <line x1="48" y1={y} x2="456" y2={y} stroke="rgba(255,255,255,0.08)" />
              <text
                x="41"
                y={y + 3.5}
                textAnchor="end"
                fontSize="9.5"
                fill="#8a93a6"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        <line x1={xOf(5)} y1={yOf(151)} x2={xOf(5)} y2={yOf(119)} stroke="#d4ff3e" strokeOpacity="0.65" strokeDasharray="2 2" />
        <text
          x={xOf(5) + 7}
          y={(yOf(151) + yOf(119)) / 2 + 3}
          fontSize="9"
          fill="#d4ff3e"
          fontFamily="JetBrains Mono, monospace"
        >
          −32 idx spike
        </text>

        <polygon
          points={`${xOf(0)},${yOf(95)} ${poly(jevons)} ${xOf(11)},${yOf(95)}`}
          fill="rgba(159,176,207,0.16)"
        />
        <polyline points={poly(naive)} fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="1.6" strokeDasharray="5 4" />
        <polyline points={poly(jevons)} fill="none" stroke="#ffffff" strokeWidth="2.4" />

        <rect x={xOf(5) - 3} y={yOf(151) - 3} width="6" height="6" fill="rgba(255,255,255,0.55)" />
        <rect x={xOf(5) - 4} y={yOf(119) - 4} width="8" height="8" fill="#d4ff3e" stroke="#111216" strokeWidth="1.2" />

        {months.map((m, i) => (
          <text
            key={i}
            x={xOf(i)}
            y="192"
            textAnchor="middle"
            fontSize="9.5"
            fill="#8a93a6"
            fontFamily="JetBrains Mono, monospace"
          >
            {m}
          </text>
        ))}

        <g transform="translate(48, 211)">
          <line x1="0" y1="-3" x2="16" y2="-3" stroke="#ffffff" strokeWidth="2.3" />
          <text x="22" y="0" fontSize="9.5" fill="#fff" fontFamily="Outfit, sans-serif">
            MoSPI Jevons + Laspeyres (CPI-24)
          </text>
          <line x1="215" y1="-3" x2="231" y2="-3" stroke="rgba(255,255,255,0.34)" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="237" y="0" fontSize="9.5" fill="#8a93a6" fontFamily="Outfit, sans-serif">
            Naive Arithmetic Mean
          </text>
        </g>
      </svg>
    </div>
  );
}

export function VayuSutraCorridorChart() {
  const routes = [
    { name: 'DEL–BOM', weight: 92, label: '24.8%', accent: true },
    { name: 'BLR–DEL', weight: 78, label: '19.4%' },
    { name: 'BOM–GOI', weight: 61, label: '14.2%' },
    { name: 'HYD–BLR', weight: 52, label: '11.8%' },
    { name: 'CCU–DEL', weight: 46, label: '10.6%' },
  ];

  return (
    <div className="flex flex-col justify-between gap-4 border border-[#262626] bg-[#111216] p-5 text-white">
      <div className="flex items-center justify-between font-tech text-[10px] uppercase tracking-[0.12em] text-[#9fb0cf]">
        <span>Laspeyres Route Weights</span>
        <span className="text-[#8a93a6]">DGCA Spec</span>
      </div>
      <div className="space-y-3">
        {routes.map((r) => (
          <div key={r.name} className="grid grid-cols-[64px_1fr_44px] items-center gap-3">
            <span className="font-mono-tech text-[11px] font-medium text-[#e6edf8]">{r.name}</span>
            <div className="h-2 w-full bg-white/10">
              <div
                className={r.accent ? 'h-full bg-[#d4ff3e]' : 'h-full bg-[#9fb0cf]'}
                style={{ width: `${r.weight}%` }}
              />
            </div>
            <span className="text-right font-mono-tech text-[11px] text-[#a1a1a1]">{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
