import { useEffect, useRef } from 'react';

/** A kite tied to the top of the name. It drifts after the cursor and stays in the sky. */
export function Kite() {
  const svg = useRef<SVGSVGElement>(null);
  const kite = useRef<SVGGElement>(null);
  const string = useRef<SVGPathElement>(null);
  const tail = useRef<SVGPathElement>(null);

  useEffect(() => {
    const hero = svg.current!.closest<HTMLElement>('.hero')!;
    const knotOn = hero.querySelector<HTMLElement>('h1 span')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let knot = { x: 0, y: 0 };
    let rest = { x: 0, y: 0 };
    let goal = { x: 0, y: 0 };
    let at = { x: 0, y: 0, vx: 0, vy: 0 };
    let frame = 0;

    const draw = () => {
      const lean = Math.max(-40, Math.min(40, at.vx * 3)) + 14;
      kite.current!.setAttribute('transform', `translate(${at.x} ${at.y}) rotate(${lean})`);
      const mx = (knot.x + at.x) / 2;
      const my = Math.max(knot.y, at.y) + 18;
      string.current!.setAttribute('d', `M${knot.x} ${knot.y}Q${mx} ${my} ${at.x} ${at.y}`);
      // The tail trails opposite to the direction of travel
      const tx = -at.vx * 4;
      tail.current!.setAttribute('d', `M0 44q${14 + tx * 0.3} 14 ${tx * 0.5} 28t${tx * 0.5 - 4} 30`);
    };
    const step = () => {
      at.vx = (at.vx + (goal.x - at.x) * 0.012) * 0.9;
      at.vy = (at.vy + (goal.y - at.y) * 0.012) * 0.9;
      at.x += at.vx;
      at.y += at.vy;
      draw();
      const moving = Math.abs(at.vx) + Math.abs(at.vy) > 0.03 || Math.hypot(goal.x - at.x, goal.y - at.y) > 0.6;
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const go = () => { if (!frame) frame = requestAnimationFrame(step); };

    const measure = () => {
      // offset* ignores the entrance animation, unlike getBoundingClientRect
      const h1 = knotOn.parentElement!;
      const size = parseFloat(getComputedStyle(h1).fontSize);
      knot = { x: h1.offsetLeft + size * 2.45, y: h1.offsetTop + size * 0.25 };
      rest = { x: knot.x + size * 0.32, y: Math.max(120, knot.y - size * 0.42) };
      goal = rest;
      at = { ...rest, vx: 0, vy: 0 };
      draw();
    };
    const move = (e: PointerEvent) => {
      if (calm.matches || e.pointerType !== 'mouse') return;
      const r = hero.getBoundingClientRect();
      goal = { x: e.clientX - r.left, y: Math.max(120, Math.min(knot.y + 20, e.clientY - r.top)) };
      go();
    };
    const leave = () => { goal = rest; if (!calm.matches) go(); };

    measure();
    document.fonts.ready.then(measure);
    addEventListener('resize', measure);
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', measure);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <svg ref={svg} className="kite art" aria-hidden="true">
      <path ref={string} className="string" />
      <g ref={kite}>
        <path ref={tail} className="string" />
        <path d="M0-46L32-6 0 44-32-6z" fill="#ff6b4a" />
        <path d="M0-46L32-6H0z" fill="#ffc83a" />
        <path d="M0-6v50L-32-6z" fill="#fff" />
        <path d="M0-46L32-6 0 44-32-6zM0-46v90M-32-6h64" />
      </g>
    </svg>
  );
}
