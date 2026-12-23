import { useDemo } from '../../motion';
import { useState } from 'react';
import { Hit } from './Hit';

const ROOMS = [
  { name: 'Bedroom', x: 90, y: 150 },
  { name: 'Study', x: 300, y: 150 },
  { name: 'Living room', x: 90, y: 270 },
  { name: 'Kitchen', x: 300, y: 270 },
];

function Furniture({ room }: { room: number }) {
  if (room === 0) return <><rect x="16" y="84" width="96" height="18" rx="6" fill="#ffafcf" /><path d="M16 110V58M112 110V92" /><rect x="22" y="68" width="32" height="16" rx="7" fill="#fff" /></>;
  if (room === 1) return <><path d="M20 76h80M30 76v34M90 76v34" /><rect x="42" y="44" width="38" height="26" rx="4" fill="#8cc4f2" /><path d="M61 70v6" /></>;
  if (room === 2) return <path d="M18 108V78q0-10 10-10t10 10v6h54v-6q0-10 10-10t10 10v30z" fill="#ff6b4a" />;
  return <><rect x="18" y="72" width="50" height="38" fill="#fff" /><rect x="68" y="40" width="34" height="70" rx="4" fill="#58bf7f" /><path d="M94 56v14M28 84h30" /></>;
}

/** Tap a room to switch its light, and the phone hears about it. */
export function HouseScene() {
  const [lit, setLit] = useState([false, true, true, false]);
  const [msg, setMsg] = useState('Dashboard and ESP32 in sync');
  const flip = (i: number) => {
    setMsg(`${ROOMS[i].name} light ${lit[i] ? 'off' : 'on'}`);
    setLit((l) => l.map((v, n) => (n === i ? !v : v)));
  };
  const demo = useDemo(() => flip(Math.floor(Math.random() * 4)), 1700);

  return (
    <div ref={demo.ref}>
      <svg className="art" viewBox="0 0 600 400" role="group" aria-label="House with four rooms">
        <path d="M500 40a34 34 0 1 0 34 46 28 28 0 0 1-34-46z" fill="#ffc83a" />
        <path d="M150 100V44h38v60" fill="#d9885f" />
        <path d="M54 152L300 24l246 128z" fill="#ff6b4a" transform="translate(-6 0)" />
        {ROOMS.map((r, i) => (
          <Hit key={r.name} className="lamp" pressed={lit[i]} onPress={() => flip(i)} label={`${r.name} light`}>
            <rect className="room" x={r.x} y={r.y} width="210" height="120" fill={lit[i] ? '#ffe08a' : '#6a68a8'} />
            <g transform={`translate(${r.x} ${r.y + 8})`}>
              <Furniture room={i} />
              <path className="glow" d="M150 34l-34 76h84l-34-76z" fill="#fff6cf" stroke="none" />
              <path d="M158-8v22" />
              <path d="M138 34q0-20 20-20t20 20z" fill={lit[i] ? '#ffc83a' : '#d8d8e6'} />
            </g>
          </Hit>
        ))}
        <path d="M20 392h560" />
      </svg>
      <p className="cap"><span className="tg" aria-live={demo.live}>{msg}</span><span>Tap a room to switch its light</span></p>
    </div>
  );
}
