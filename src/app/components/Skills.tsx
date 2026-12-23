import { useEffect, useRef, useState } from 'react';
import { groups, LEVELS, type Skill } from '../data/skills';
import { projects } from '../data/projects';
import { isCalm, onScreen, useStillOffscreen } from '../motion';
import { Jumpy } from './Jumpy';
import { openProject } from './Work';

const LIQUID = ['#ffc83a', '#ff6b4a', '#58bf7f'];

/** Which projects each skill went into (project ids). */
const USED_IN: Record<string, number[]> = {
  java: [1, 5], python: [2, 3], cpp: [6], dsa: [2],
  spring: [1, 5], backend: [1, 5], react: [1, 5], iot: [6],
  ml: [2], dl: [2], rag: [3], agents: [3],
};

/** Four glass shapes. Each is a closed outline standing on y=180 in a 140x190 box. */
const GLASS = [
  { body: 'M44 44v18c0 8-26 14-26 34v68q0 14 14 14h76q14 0 14-14V96c0-20-26-26-26-34V44z', neck: 44, stop: [38, 24, 64] },
  { body: 'M54 40v44L16 158q-8 20 12 20h84q20 0 12-20L86 84V40z', neck: 40, stop: [48, 20, 44] },
  { body: 'M26 52q-8 0-8 10v102q0 14 14 14h76q14 0 14-14V62q0-10-8-10z', neck: 52, stop: [22, 30, 96] },
  { body: 'M54 40v26C28 72 12 94 12 120c0 34 26 58 58 58s58-24 58-58c0-26-16-48-42-54V40z', neck: 40, stop: [48, 20, 44] },
];

function Jar({ skill, shape, colour }: { skill: Skill; shape: number; colour: string }) {
  const g = GLASS[shape];
  // Liquid height tells the level: one, two or three thirds of the glass
  const top = 178 - (178 - g.neck - 14) * (LEVELS[skill.level].filled / 3);
  const clip = `glass-${skill.id}`;
  return (
    <svg className="art" viewBox="0 0 140 182" aria-hidden="true">
      <clipPath id={clip}><path d={g.body} /></clipPath>
      <path d={g.body} fill="#fff" />
      <g clipPath={`url(#${clip})`} stroke="none">
        <g className="fill">
          <path className="wave" fill={colour} d={`M-24 ${top}q12-9 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0V190H-24z`} />
        </g>
      </g>
      <path d={g.body} />
      <rect x={g.stop[0]} y={g.stop[1]} width={g.stop[2]} height="22" rx="6" fill="#d9885f" />
    </svg>
  );
}

const FLASK = 'M128 30v92L34 268q-22 44 26 44h200q48 0 26-44L192 122V30z';

export function Skills() {
  const section = useRef<HTMLElement>(null);
  const flask = useRef<SVGSVGElement>(null);
  const [picked, setPicked] = useState({ group: 2, id: 'rag' });
  const [full, setFull] = useState(false);
  const skill = groups[picked.group].skills.find((s) => s.id === picked.id)!;
  useStillOffscreen(section);

  // Jars fill the first time the shelves come into view
  useEffect(() => {
    const io = new IntersectionObserver((es) => { if (onScreen(es)) { setFull(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  const pour = (e: React.MouseEvent<HTMLElement>, group: number, id: string) => {
    setPicked({ group, id });
    if (isCalm()) return;
    e.currentTarget.querySelector('svg')!.animate(
      [{ transform: 'none' }, { transform: 'translateY(-34px) rotate(12deg)', offset: 0.25 }, { transform: 'translate(12px,-40px) rotate(72deg)', offset: 0.6 }, { transform: 'none' }],
      { duration: 900, easing: 'ease-in-out' },
    );
    flask.current?.animate(
      [{ transform: 'none' }, { transform: 'scale(1.06, .94)', offset: 0.3 }, { transform: 'scale(.97, 1.04) rotate(2deg)', offset: 0.6 }, { transform: 'none' }],
      { duration: 650, delay: 420, easing: 'ease-out' },
    );
  };

  return (
    <section id="skills" ref={section} aria-labelledby="skills-heading" className={`section lab ${full ? 'full' : ''}`}>
      <h2 id="skills-heading"><Jumpy text="Pick a jar, pour it in" /></h2>
      <div className="shelves">
        <div>
          {groups.map((g, gi) => (
            <div key={g.label} className="shelf" role="group" aria-label={g.label}>
              <div className="jars">
                {g.skills.map((s, si) => (
                  <button key={s.id} type="button" className="jar" style={{ '--d': `${(gi * 4 + si) * 70}ms` } as React.CSSProperties}
                    aria-pressed={picked.id === s.id} onClick={(e) => pour(e, gi, s.id)}>
                    <Jar skill={s} shape={(si + gi) % 4} colour={LIQUID[gi]} />
                    <span className="plank" />
                    <span className="name">{s.title}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className="key">Full jar: daily use. Two thirds: used in real builds.</p>
        </div>
        <div className="brew">
          <svg ref={flask} className="art" viewBox="0 0 320 320" aria-hidden="true">
            <clipPath id="flask"><path d={FLASK} /></clipPath>
            <path d={FLASK} fill="#fff" />
            <g clipPath="url(#flask)" stroke="none">
              <path className="soup amb" style={{ fill: LIQUID[picked.group] }} d={`M-80 170${'q20-14 40 0t40 0'.repeat(6)}V330H-80z`} />
              {[[96, 0], [150, 1.1], [204, 0.5], [234, 1.7], [122, 2.2]].map(([x, d]) => (
                <circle key={x} className="fizzle amb" cx={x} cy="300" r={x % 4 ? 7 : 11} style={{ animationDelay: `${-d}s` }} />
              ))}
            </g>
            <path d={FLASK} />
            <path d="M112 30h96" strokeWidth="14" />
            <path d="M196 236l22 34" stroke="#fff" strokeWidth="9" />
          </svg>
          <div className="label" aria-live="polite">
            <h3>{skill.title}</h3>
            <p>{skill.tools.join(', ')}</p>
            <div className="used">
              <span>Poured into</span>
              {USED_IN[skill.id].map((id) => (
                <button key={id} type="button" className="btn" onClick={() => openProject(id)}>{projects.find((p) => p.id === id)!.title}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
