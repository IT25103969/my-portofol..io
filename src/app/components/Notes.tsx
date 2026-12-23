import { useState, type ComponentType, type CSSProperties } from 'react';
import { notes, type Note } from '../data/notes';
import { useDemo } from '../motion';
import { Jumpy } from './Jumpy';
import { Sheet } from './Sheet';

function Crow({ flip }: { flip?: boolean }) {
  return (
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      <path d="M-14 62v22M8 62v22" strokeWidth="6" />
      <path d="M-86 44L-30 8C-22-26 8-46 36-40c22 4 30 24 24 42C52 42 18 68-20 64-40 62-58 54-86 44z" fill="#3b3f4d" />
      <path d="M-40 28C-20 6 8 8 20 22 6 46-20 50-40 28z" fill="#5a6070" />
      <path d="M58-24L98-12 58-2z" fill="#ffc83a" /><circle cx="40" cy="-20" r="8" fill="#fff" /><circle cx="43" cy="-20" r="2.500" fill="var(--line)" strokeWidth="2" />
    </g>
  );
}

/** Two sources, one question. Someone has to settle it. */
function CrowScene() {
  const [turn, setTurn] = useState(0);
  const demo = useDemo(() => setTurn((t) => (t + 1) % 3), 1900);
  return (
    <div ref={demo.ref}>
      <svg className="art" viewBox="0 0 600 330" role="img" aria-label="Two crows on a wire argue about a date. The one with newer evidence wins.">
        <path d="M-60 262Q300 300 660 262" />
        {[['31 March!', 150], ['31 May!', 450]].map(([say, x], i) => (
          <g key={say} className={`crow ${turn === i || (turn === 2 && i === 1) ? 'caw' : ''}`}>
            <g transform={`translate(${x} 190)`}><Crow flip={i === 1} /></g>
            <g className="say">
              <path d={i ? 'M392 20h176q18 0 18 18v44q0 18-18 18H440l-22 26 2-26h-28q-18 0-18-18V38q0-18 18-18z' : 'M32 20h176q18 0 18 18v44q0 18-18 18h-28l2 26-22-26H32q-18 0-18-18V38q0-18 18-18z'} fill={turn === 2 && i === 1 ? '#58bf7f' : '#fff'} />
              <text x={i ? 480 : 120} y="74" fontSize="40" textAnchor="middle">{say}</text>
            </g>
          </g>
        ))}
      </svg>
      <div className="cap">
        <button type="button" className="btn quiet" onClick={() => setTurn((t) => (t === 2 ? 0 : 2))}>{turn === 2 ? 'Let them argue' : 'Settle it'}</button>
        <span>{turn === 2 ? 'The newer document wins.' : 'Two sources, two answers.'}</span>
      </div>
    </div>
  );
}

const CASTS = [
  { ask: 'error E-4042', fish: 'E-4042 fix', meaning: false, words: true },
  { ask: 'get my money back', fish: 'Refund policy', meaning: true, words: false },
];

/** One line fishes by meaning, the other by exact words. Each misses what the other lands. */
function FishingScene() {
  const [n, setN] = useState(0);
  const demo = useDemo(() => setN((v) => 1 - v), 3400);
  const cast = CASTS[n];
  return (
    <div ref={demo.ref}>
      <svg className="art" viewBox="0 0 600 330" role="img" aria-label={`Searching for "${cast.ask}": ${cast.words ? 'keyword search' : 'semantic search'} finds "${cast.fish}", the other finds nothing.`}>
        <path d="M-10 190q30-18 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V340H-10z" fill="#58bfc0" />
        {[{ x: 40, name: 'Meaning', hit: cast.meaning }, { x: 330, name: 'Exact words', hit: cast.words }].map(({ x, name, hit }) => (
          <g key={name} transform={`translate(${x} 0)`}>
            <path d="M0 176h150l-18 40H18z" fill="#d9885f" />
            <text x="75" y="206" fontSize="25" textAnchor="middle">{name}</text>
            <path d="M46 176V120M46 120L196 44" strokeWidth="7" />
            <circle cx="46" cy="104" r="18" fill="#c97a55" /><path d="M20 98q26-34 52 0z" fill="#ffc83a" />
            <g className={`line ${hit ? 'hit' : ''}`}>
              <path d="M196 44V236" strokeWidth="3" />
              {hit ? (
                <g transform="translate(196 262)">
                  <path d="M-86 0C-60-40 40-40 74 0 40 40-60 40-86 0zM74 0l30-22v44z" fill="#ffc83a" />
                  <text x="-6" y="8" fontSize="23" textAnchor="middle">{cast.fish}</text>
                </g>
              ) : <path d="M196 236q0 26-20 22-12-4-8-16" strokeWidth="4" />}
            </g>
          </g>
        ))}
      </svg>
      <div className="cap">
        {CASTS.map((c, i) => (
          <button key={c.ask} type="button" className={`btn ${n === i ? '' : 'quiet'}`} aria-pressed={n === i} onClick={() => setN(i)}>{c.ask}</button>
        ))}
      </div>
    </div>
  );
}

const stage: Record<string, { line: string; field: string; Scene: ComponentType }> = {
  'conflicting-evidence': { line: 'What if your sources disagree?', field: 'var(--sky)', Scene: CrowScene },
  'hybrid-retrieval': { line: 'Why search with two lines?', field: 'var(--sun)', Scene: FishingScene },
};

export function Notes() {
  const [open, setOpen] = useState<Note | null>(null);
  return (
    <section id="notes" aria-labelledby="notes-heading" className="notes">
      <h2 id="notes-heading"><Jumpy text="Notes, mostly drawn" /></h2>
      {notes.map((n) => {
        const { line, field, Scene } = stage[n.id];
        return (
          <article key={n.id} className="note" style={{ '--field': field } as CSSProperties}>
            <h3>{line}</h3>
            <div className="scene"><Scene /></div>
            <button type="button" className="btn" onClick={() => setOpen(n)}>
              Read the note ({n.readTime})<span className="sr-only">: {n.title}</span>
            </button>
          </article>
        );
      })}
      {open && (
        <Sheet title={open.title} field={stage[open.id].field} onClose={() => setOpen(null)}>
          {open.body.map((p) => <p key={p}>{p}</p>)}
        </Sheet>
      )}
    </section>
  );
}
