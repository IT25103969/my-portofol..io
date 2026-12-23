import { useEffect, useRef, useState, type RefObject } from 'react';

/** True when the visitor asked for less motion, in the OS or with the pause button. */
export const isCalm = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches || 'paused' in document.documentElement.dataset;

/** Updates can arrive in batches after a fast scroll; only the newest one is true now. */
export const onScreen = (entries: IntersectionObserverEntry[]) => entries[entries.length - 1].isIntersecting;

/** Marks an element data-still while it is off screen, so its ambient animations stop. */
export function useStillOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver((es) => { el.dataset.still = String(!onScreen(es)); });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

/**
 * Plays a scene by itself while it is on screen. It waits while the pointer rests on it and
 * stops for good once the visitor uses it. `touched` turns on live announcements from then on.
 */
export function useDemo(tick: () => void, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const latest = useRef(tick);
  latest.current = tick;
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return;
    const el = ref.current!;
    let seen = false;
    let over = false;
    const io = new IntersectionObserver((es) => { seen = onScreen(es); }, { threshold: 0.4 });
    io.observe(el);
    const timer = setInterval(() => { if (seen && !over && !isCalm()) latest.current(); }, ms);
    const enter = (e: PointerEvent) => { over = e.pointerType === 'mouse'; };
    const leave = () => { over = false; };
    const stop = () => setTouched(true);
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointerdown', stop);
    el.addEventListener('keydown', stop);
    return () => {
      io.disconnect();
      clearInterval(timer);
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointerdown', stop);
      el.removeEventListener('keydown', stop);
    };
  }, [touched, ms]);

  return { ref, touched, live: touched ? ('polite' as const) : ('off' as const) };
}
