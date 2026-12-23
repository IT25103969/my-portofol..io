import { useEffect, useRef } from 'react';
import { isCalm, onScreen } from '../motion';

const hop = (e: React.PointerEvent<HTMLElement>) => {
  if (isCalm()) return;
  e.currentTarget.animate(
    [
      { transform: 'none' },
      { transform: 'translateY(-.16em) rotate(-5deg)', offset: 0.35 },
      { transform: 'scale(1.06, .9)', offset: 0.75 },
      { transform: 'none' },
    ],
    { duration: 480, easing: 'ease-out' },
  );
};

/** Heading text whose letters land one by one on arrival and hop under the cursor. */
export function Jumpy({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      if (!onScreen(es)) return;
      io.disconnect();
      if (isCalm()) return;
      ref.current?.querySelectorAll('b').forEach((b, i) =>
        b.animate(
          [{ transform: 'translateY(-.9em) rotate(-16deg)', opacity: 0 }, { opacity: 1, offset: 0.4 }, { transform: 'none' }],
          { duration: 520, delay: i * 22, easing: 'cubic-bezier(.3,1.6,.5,1)', fill: 'backwards' },
        ),
      );
    }, { threshold: 0.3 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="jumpy">
        {text.split(' ').map((w, i) => (
          <span key={i}><i>{[...w].map((c, k) => <b key={k} onPointerEnter={hop}>{c}</b>)}</i> </span>
        ))}
      </span>
    </>
  );
}
