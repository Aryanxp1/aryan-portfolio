export function HeroSideRails() {
  const gutterNums = [120, 280, 440];

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
      aria-hidden="true"
    >
      <div className="relative mx-auto h-full max-w-[1440px]">
        {/* Left Vertical Gradient Rail + Dual Tick Ruler + Gutter Numbers + Traveling Beam */}
        <div className="nl-rail-v left-6 xl:left-10">
          {/* Dual Tick Ruler (24px minor + 120px major, softly masked mid-height) */}
          <div className="nl-gticks" />

          {/* Left Gutter Coordinate Labels */}
          <div className="absolute inset-y-0 -left-9 w-8">
            {gutterNums.map((num) => (
              <span
                key={num}
                style={{ top: `${num}px` }}
                className="absolute right-0 -translate-y-1/2 font-mono-tech text-[9px] tracking-[0.04em] text-[#737c8c]/70"
              >
                {num}
              </span>
            ))}
          </div>

          {/* Top Intersection Square + Label */}
          <span className="nl-rail-node top-0" />
          <div className="absolute top-3 left-3.5 flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.12em] whitespace-nowrap text-[#7c8596] uppercase">
            <span className="h-1 w-1 bg-[#9fb0cf]" />
            <span>000 / INSPECT</span>
          </div>

          {/* Mid-upper subtle anchor node */}
          <span className="nl-rail-node top-[148px]" />

          {/* Vertical Traveling Packet Beam */}
          <span className="nl-vpkt" />

          {/* Bottom-Left Crosshair Flare anchored cleanly below hero split */}
          <span className="nl-hx bottom-[-12px]" />
          <div className="absolute top-[calc(100%+12px)] left-3.5 flex items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.12em] whitespace-nowrap text-[#7c8596] uppercase">
            <span className="h-1 w-1 bg-[#9fb0cf]" />
            <span>SYSTEMS TELEMETRY, LIVE</span>
          </div>
        </div>

        {/* Right Vertical Gradient Rail + Counter Crosshair */}
        <div className="nl-rail-v right-6 xl:right-10">
          <span className="nl-rail-node top-0" />
          <span className="nl-rail-node bottom-[-3px] opacity-75" />
        </div>

        {/* Bottom Subtle Horizontal Guide + Traveling Horizontal Packet */}
        <div className="absolute right-6 bottom-0 left-6 h-px bg-gradient-to-r from-[#9fb0cf]/32 via-white/[0.06] to-[#9fb0cf]/22 xl:right-10 xl:left-10">
          <span className="nl-hpkt" />
        </div>
      </div>
    </div>
  );
}
