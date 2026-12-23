import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import figure from '../../assets/figure.webp';
import { useShades } from '../shades';
import { isCalm as calm, onScreen } from '../motion';
import { CoastTrain, Seafront } from './scenes/Seafront';
import { Kite } from './scenes/Kite';

function Word({ text, from }: { text: string; from: number }) {
  const hop = (e: React.PointerEvent<HTMLElement>) => {
    if (calm()) return;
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
  return (
    <span aria-hidden="true">
      {[...text].map((c, i) => (
        <b key={i} style={{ '--i': i, '--n': i + from } as React.CSSProperties} onPointerEnter={hop}>{c}</b>
      ))}
    </span>
  );
}

export function Hero() {
  const { on, toggle } = useShades();
  const hero = useRef<HTMLElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(true);

  // Nothing animates while the hero is off screen
  useEffect(() => {
    const io = new IntersectionObserver((es) => setSeen(onScreen(es)));
    io.observe(hero.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused) document.documentElement.dataset.paused = '';
    else delete document.documentElement.dataset.paused;
  }, [paused]);

  // Pointer position as -1..1, read by the depth layers in CSS
  const look = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || calm()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--px', String(((e.clientX - r.left) / r.width) * 2 - 1));
    e.currentTarget.style.setProperty('--py', String(((e.clientY - r.top) / r.height) * 2 - 1));
  };

  const tapShades = (e: React.MouseEvent) => {
    toggle(e);
    if (calm()) return;
    img.current?.animate(
      [{ rotate: '0deg' }, { rotate: '-3.5deg', offset: 0.3 }, { rotate: '1.2deg', offset: 0.65 }, { rotate: '0deg' }],
      { duration: 800, delay: 150, easing: 'ease-in-out' },
    );
  };

  return (
    <section id="top" ref={hero} className="hero" data-still={paused || !seen} onPointerMove={look}>
      <Seafront />
      <h1 aria-label="Shihaz Shaheem">
        <Word text="Shihaz" from={0} />
        <Word text="Shaheem" from={3} />
      </h1>
      <Kite />
      <CoastTrain />

      <div className="intro">
        <p>
          I build retrieval and agent systems, Spring Boot backends, and AI that runs on real hardware.
          Co-founder and CEO of AlchemyX Global, building AI systems for businesses, and an IT undergraduate at SLIIT
          specialising in AI.
        </p>
        <div className="row">
          <a href="#projects" className="btn">See my work</a>
          <a href="#contact" className="btn quiet">Available for work</a>
        </div>
      </div>

      <div className="figure">
        <img
          ref={img}
          src={figure}
          width={1100}
          height={1628}
          alt="Illustration of Shihaz Shaheem in a cream T-shirt and jeans, pushing up a pair of sunglasses"
        />
        <button type="button" className="shades-hit" onClick={tapShades} aria-pressed={on} aria-label="Shades (dark theme)" />
        <svg className="glint" viewBox="-50 -50 100 100" aria-hidden="true">
          <path d="M0-50C4-10 10-4 50 0 10 4 4 10 0 50-4 10-10 4-50 0-10-4-4-10 0-50z" fill="#fff" />
        </svg>
        <div className="hint" aria-hidden="true">
          {on ? 'Tap again for daylight' : 'Tap the shades'}
          <svg viewBox="0 0 80 50" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M74 6c-4 24-26 36-66 32M22 26L7 38l14 9" />
          </svg>
        </div>
      </div>

      <button type="button" className="still" onClick={() => setPaused((v) => !v)} aria-label={paused ? 'Play animation' : 'Pause animation'}>
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </section>
  );
}
