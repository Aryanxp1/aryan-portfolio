import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+#';

interface ScrambleTextProps {
  text: string;
  className?: string;
}

export function ScrambleText({ text, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  const run = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const duration = 360;

    const frame = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(p * text.length);
      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '·' || ch === '-' || i < revealed) {
          out += ch;
        } else {
          out += GLYPHS[(i * 7 + Math.floor(now / 30)) % GLYPHS.length];
        }
      }
      setDisplay(out);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = requestAnimationFrame(frame);
  }, [text]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <span className={className} onMouseEnter={run}>
      {display}
    </span>
  );
}
