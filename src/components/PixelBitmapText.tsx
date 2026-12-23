import { useEffect, useRef } from 'react';

const BITMAPS: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '10000', '11110', '00001', '00001', '11110'],
  '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '%': ['11001', '11010', '00010', '00100', '01000', '01011', '10011'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  ',': ['00000', '00000', '00000', '00000', '00100', '00100', '01000'],
  ' ': ['000', '000', '000', '000', '000', '000', '000'],
};

interface PixelBitmapTextProps {
  value: string;
  cellSize?: number;
  gap?: number;
  color?: string;
  accentColor?: string;
  className?: string;
  ariaLabel?: string;
}

export function PixelBitmapText({
  value,
  cellSize = 8,
  gap = 2,
  color = '#0a1128',
  accentColor = '#33476f',
  className = '',
  ariaLabel,
}: PixelBitmapTextProps) {
  const chars = value.split('');
  const step = cellSize + gap;
  let cursorX = 0;

  const rects: Array<{ x: number; y: number; fill: string; key: string }> = [];

  chars.forEach((ch, ci) => {
    const grid = BITMAPS[ch] ?? BITMAPS[' '];
    const widthCols = grid[0].length;
    grid.forEach((row, ry) => {
      for (let cx = 0; cx < row.length; cx++) {
        if (row[cx] === '1') {
          const isAccent = (cx + ry + ci) % 9 === 0 || (ch === '%' && ry <= 1 && cx <= 1);
          rects.push({
            x: cursorX + cx * step,
            y: ry * step,
            fill: isAccent ? accentColor : color,
            key: `${ci}-${cx}-${ry}`,
          });
        }
      }
    });
    cursorX += (widthCols + 1.15) * step;
  });

  const totalW = Math.max(10, cursorX - step);
  const totalH = 7 * step - gap;

  return (
    <svg
      width={totalW}
      height={totalH}
      viewBox={`0 0 ${totalW} ${totalH}`}
      className={className}
      role="img"
      aria-label={ariaLabel ?? value}
      shapeRendering="crispEdges"
    >
      {rects.map((r) => (
        <rect key={r.key} x={r.x} y={r.y} width={cellSize} height={cellSize} fill={r.fill} />
      ))}
    </svg>
  );
}

interface WordFillTextProps {
  text: string;
  dark?: boolean;
  className?: string;
}

export function WordFillText({ text, dark = false, className = '' }: WordFillTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLSpanElement>('[data-wf]'));
    const targetColor = dark ? '#ffffff' : '#0a1128';
    const baseColor = dark ? 'rgba(255,255,255,0.2)' : 'rgba(10,17,40,0.16)';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      words.forEach((w) => {
        w.style.color = targetColor;
      });
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(0, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.48 + rect.height)));
      const lit = progress * (words.length + 0.5);
      words.forEach((w, i) => {
        if (i < Math.floor(lit)) {
          w.style.color = targetColor;
        } else if (i === Math.floor(lit)) {
          const frac = lit - Math.floor(lit);
          w.style.color = dark
            ? `rgba(255,255,255,${(0.2 + frac * 0.8).toFixed(2)})`
            : `rgba(10,17,40,${(0.16 + frac * 0.84).toFixed(2)})`;
        } else {
          w.style.color = baseColor;
        }
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [dark, text]);

  const tokens = text.split(' ');
  return (
    <h2 ref={ref} className={className}>
      {tokens.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-wf
          className={`word-fill-word ${dark ? 'word-fill-word--dark' : ''}`}
        >
          {word}
        </span>
      ))}
    </h2>
  );
}
