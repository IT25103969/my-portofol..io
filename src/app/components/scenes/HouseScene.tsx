import { useDemo } from '../../motion';
import { useState } from 'react';
import { Hit } from './Hit';
import { Art, useScene } from './Art';
import dark from '../../../assets/3d/house-off.webp';
import bright from '../../../assets/3d/house-on.webp';

const ROOMS = [
  { name: 'Bedroom', x: 90, y: 150 },
  { name: 'Study', x: 300, y: 150 },
  { name: 'Living room', x: 90, y: 270 },
  { name: 'Kitchen', x: 300, y: 270 },
];

/** Tap a room to switch its light, and the phone hears about it. */
export function HouseScene() {
  const [lit, setLit] = useState([false, true, true, false]);
  const [msg, setMsg] = useState('Dashboard and ESP32 in sync');
  const flip = (i: number) => {
    setMsg(`${ROOMS[i].name} light ${lit[i] ? 'off' : 'on'}`);
    setLit((l) => l.map((v, n) => (n === i ? !v : v)));
  };
  const { svg, near } = useScene();
  const demo = useDemo(() => flip(Math.floor(Math.random() * 4)), 1700);

  return (
    <div ref={demo.ref}>
      <svg ref={svg} className="art" viewBox="0 0 600 400" role="group" aria-label="House with four rooms">
        <path d="M500 40a34 34 0 1 0 34 46 28 28 0 0 1-34-46z" fill="#ffc83a" />
        <path d="M4 397h592" />
        <Art src={dark} near={near} width="600" height="400" />
        {/* The same house with every lamp on, showing only through the rooms that are lit */}
        {ROOMS.map((r, i) => (
          <Hit key={r.name} className="lamp" pressed={lit[i]} onPress={() => flip(i)} label={`${r.name} light`}>
            <clipPath id={`room-${i}`}><rect x={r.x + 5} y={r.y + 5} width="200" height="110" /></clipPath>
            <rect className="room" x={r.x} y={r.y} width="210" height="120" fill="transparent" stroke="none" />
            <g clipPath={`url(#room-${i})`}><Art className="glow" src={bright} near={near} width="600" height="400" /></g>
          </Hit>
        ))}
      </svg>
      <p className="cap"><span className="tg" aria-live={demo.live}>{msg}</span><span>Tap a room to switch its light</span></p>
    </div>
  );
}
