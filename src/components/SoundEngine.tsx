import { useEffect } from 'react';
import { uiStore } from '../state/uiStore';

const INTERACTIVE_SEL =
  'a[href], button, [role="button"], [role="tab"], input[type="submit"], summary, [data-sound="on"]';

export function SoundEngine() {
  useEffect(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    let ctx: AudioContext | null = null;
    let disposed = false;

    const ensureCtx = () => {
      if (!ctx && !disposed) {
        ctx = new AudioCtx();
      }
      return ctx;
    };

    const playTap = (variation: number) => {
      if (disposed || uiStore.getState().muted) return;
      const c = ensureCtx();
      if (!c || c.state !== 'running') return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      const freqs = [1120, 1280, 960, 1400, 1060];
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freqs[variation % freqs.length], now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.018);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.02);
      osc.connect(gain).connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.022);
    };

    const playSelect = () => {
      if (disposed || uiStore.getState().muted) return;
      const c = ensureCtx();
      if (!c) return;
      const trigger = () => {
        if (disposed || !c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(185, now + 0.04);
        gain.gain.setValueAtTime(0.075, now);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.046);
        osc.connect(gain).connect(c.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      };
      if (c.state === 'running') {
        trigger();
      } else {
        c.resume().then(trigger).catch(() => {});
      }
    };

    const findTarget = (el: EventTarget | null): Element | null => {
      if (!(el instanceof Element)) return null;
      const match = el.closest(INTERACTIVE_SEL);
      if (!match || match.closest('[data-sound="off"]') || match.matches(':disabled')) return null;
      return match;
    };

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let lastEl: Element | null = null;
    let lastTime = 0;
    let lastIdx = -1;

    const onOver = (e: PointerEvent) => {
      if (!finePointer.matches) return;
      const el = findTarget(e.target);
      if (el === lastEl) return;
      lastEl = el;
      if (!el) return;
      const now = performance.now();
      if (now - lastTime < 70) return;
      lastTime = now;
      let idx = Math.floor(Math.random() * 5);
      if (idx === lastIdx) idx = (idx + 1) % 5;
      lastIdx = idx;
      playTap(idx);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (findTarget(e.target)) playSelect();
    };

    window.addEventListener('pointerover', onOver, { capture: true, passive: true });
    window.addEventListener('pointerdown', onDown, { capture: true, passive: true });

    return () => {
      disposed = true;
      window.removeEventListener('pointerover', onOver, { capture: true });
      window.removeEventListener('pointerdown', onDown, { capture: true });
      if (ctx) ctx.close().catch(() => {});
    };
  }, []);

  return null;
}
