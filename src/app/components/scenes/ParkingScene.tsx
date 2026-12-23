import { useDemo } from '../../motion';
import { useState } from 'react';
import { Hit } from './Hit';
import { Art, useScene } from './Art';
import tomato from '../../../assets/3d/car-tomato.webp';
import sky from '../../../assets/3d/car-sky.webp';
import white from '../../../assets/3d/car-white.webp';
import leaf from '../../../assets/3d/car-leaf.webp';
import pink from '../../../assets/3d/car-pink.webp';
import violet from '../../../assets/3d/car-violet.webp';

const CARS = [tomato, sky, white, leaf, pink, violet];
const COLS = 6;

/** Tap a bay to park a car or send it off. */
export function ParkingScene() {
  const [taken, setTaken] = useState(() => [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1].map(Boolean));
  const free = taken.filter((t) => !t).length;
  const flip = (i: number) => setTaken((t) => t.map((v, n) => (n === i ? !v : v)));

  const { svg, near } = useScene();
  const demo = useDemo(() => flip(Math.floor(Math.random() * taken.length)), 900);

  return (
    <div ref={demo.ref}>
      <svg ref={svg} className="art" viewBox="0 0 800 520" role="group" aria-label="Car park with 12 bays">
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
              <g transform={`translate(${x + 8} ${y + 11})`}><g className="car"><Art src={CARS[(i * 5 + 1) % 6]} near={near} x="-8" y="-8" width="120" height="164" /></g></g>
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
