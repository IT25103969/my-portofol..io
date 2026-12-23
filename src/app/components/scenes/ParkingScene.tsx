import { useDemo } from '../../motion';
import { useState } from 'react';
import { Hit } from './Hit';

const PAINT = ['#ff6b4a', '#8cc4f2', '#fff', '#58bf7f', '#ffafcf', '#5b57b8'];
const COLS = 6;

function Car({ paint }: { paint: string }) {
  return (
    <g>
      <path d="M16 34h-7M88 34h7M16 108h-7M88 108h7" strokeWidth="12" />
      <rect x="16" y="6" width="72" height="136" rx="26" fill={paint} />
      <path d="M26 50q26-14 52 0l-6 20H32z" fill="#cfe6f7" />
      <path d="M32 112h40l5 14q-25 8-50 0z" fill="#cfe6f7" />
      <path d="M28 18h10M66 18h10" stroke="#fff" strokeWidth="7" />
    </g>
  );
}

/** Tap a bay to park a car or send it off. */
export function ParkingScene() {
  const [taken, setTaken] = useState(() => [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1].map(Boolean));
  const free = taken.filter((t) => !t).length;
  const flip = (i: number) => setTaken((t) => t.map((v, n) => (n === i ? !v : v)));

  const demo = useDemo(() => flip(Math.floor(Math.random() * taken.length)), 900);

  return (
    <div ref={demo.ref}>
      <svg className="art" viewBox="0 0 800 520" role="group" aria-label="Car park with 12 bays">
        <rect x="4" y="4" width="792" height="512" rx="34" fill="#5a6070" />
        <path d="M60 260h680" stroke="#fff" strokeWidth="7" strokeDasharray="34 30" />
        {taken.map((t, i) => {
          const top = i < COLS;
          const x = 40 + (i % COLS) * 120;
          const y = top ? 24 : 326;
          return (
            <Hit key={i} className={`slot ${top ? 'top' : 'bottom'}`} pressed={t} onPress={() => flip(i)}
              label={`Bay ${i + 1}, ${t ? 'taken' : 'free'}`}>
              <rect className="pad" x={x + 5} y={y} width="110" height="170" rx="12" fill={t ? '#7b8294' : '#b9edc9'} />
              <text x={x + 60} y={y + 104} textAnchor="middle" fontSize="50">{i + 1}</text>
              <g transform={`translate(${x + 8} ${y + 11})`}><g className="car"><Car paint={PAINT[(i * 5 + 1) % 6]} /></g></g>
            </Hit>
          );
        })}
      </svg>
      <p className="cap" aria-live={demo.live}>
        {free === 0 ? 'Lot full. Overflow alert sent.' : `${free} of 12 bays free. Tap a bay to park a car.`}
      </p>
    </div>
  );
}
