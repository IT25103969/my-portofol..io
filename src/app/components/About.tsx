import { useRef, useState } from 'react';
import { isCalm, useStillOffscreen } from '../motion';
import { Jumpy } from './Jumpy';

const FACTS = [
  { ask: 'What do I study?', tell: 'Artificial Intelligence, in a BSc (Hons) in IT at SLIIT, Colombo.' },
  { ask: 'What do I run?', tell: 'AlchemyX Global, building AI systems for businesses.' },
  { ask: 'What do I care about?', tell: 'Clarity, restraint and craft, down to the smallest interaction.' },
];

const FISH = [
  // top %, size px, seconds, colour, swims left?
  [16, 92, 26, '#ffc83a', false], [34, 64, 19, '#ff6b4a', true], [58, 120, 34, '#ffafcf', false],
  [74, 72, 22, '#fff', true], [86, 84, 29, '#ffc83a', true],
] as const;

function Bubble({ ask, tell }: { ask: string; tell: string }) {
  const [popped, setPopped] = useState(false);
  const pop = (e: React.MouseEvent<HTMLElement>) => {
    setPopped((v) => !v);
    if (isCalm()) return;
    e.currentTarget.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(.82)', offset: 0.2 }, { transform: 'scale(1.09)', offset: 0.55 }, { transform: 'scale(1)' }],
      { duration: 520, easing: 'ease-out' },
    );
  };
  return (
    <div className="float amb">
      <button type="button" className="bubble-btn" aria-pressed={popped} onClick={pop}>
        <span aria-live="polite">{popped ? tell : ask}</span>
        {!popped && <small>Pop me</small>}
      </button>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  useStillOffscreen(ref);
  return (
    <section id="about" ref={ref} aria-labelledby="about-heading" className="deep">
      <svg className="surface" viewBox="0 0 1600 60" preserveAspectRatio="none" aria-hidden="true">
        <path className="amb" d={`M-200 34${'q50-34 100 0t100 0'.repeat(10)}V70H-200z`} />
      </svg>
      <div className="fishes" aria-hidden="true">
        {FISH.map(([top, w, s, c, left], i) => (
          <div key={i} className={`fish amb ${left ? 'left' : ''}`} style={{ top: `${top}%`, width: w, animationDuration: `${s}s`, animationDelay: `${-i * 7}s` }}>
            <svg className="art" viewBox="0 0 120 70">
              <path className="fin amb" d="M30 35L4 12q8 23 0 46z" fill={c} />
              <path d="M24 35C44 4 88 4 114 35 88 66 44 66 24 35z" fill={c} />
              <path d="M58 14q-14 21 0 42M74 12q-10 23 0 46" strokeWidth="4" />
              <circle cx="96" cy="30" r="4" fill="var(--line)" stroke="none" />
            </svg>
          </div>
        ))}
        {[8, 27, 46, 63, 81, 94].map((x, i) => (
          <i key={x} className="fizz amb" style={{ left: `${x}%`, width: 10 + (i % 3) * 8, animationDuration: `${7 + i}s`, animationDelay: `${-i * 2.3}s` }} />
        ))}
      </div>
      <h2 id="about-heading"><Jumpy text="I turn models, data and ideas into things people can use." /></h2>
      <div className="bubbles">{FACTS.map((f) => <Bubble key={f.ask} {...f} />)}</div>
      <svg className="seabed art" viewBox="0 0 1600 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M170 150c-6-50-40-50-36-96M170 150c0-60 26-60 20-122M172 150c10-40 46-40 44-84" stroke="#ff6b4a" strokeWidth="16" />
        <path className="weed amb" d="M1240 160c-30-40 24-60 0-110M1280 160c-24-50 30-70 6-140M1320 160c-20-30 20-50 4-90" stroke="#1f7a4c" strokeWidth="14" />
        <path d="M-20 180V130c200-50 380 10 620-10s420-50 640-14 240 30 400 14v60z" fill="var(--shore)" />
        <path d="M760 98l12-28 12 28 30 2-24 18 8 28-26-16-26 16 8-28-24-18z" fill="#ffc83a" />
      </svg>
    </section>
  );
}
