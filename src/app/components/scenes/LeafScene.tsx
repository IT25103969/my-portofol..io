import { useDemo } from '../../motion';
import { useRef, useState } from 'react';

const LEAF = 'M16 232C120 96 300 40 470 62c58 8 100 26 118 46-34 44-112 104-236 132C220 270 92 268 16 232z';
const SPOTS = [[196, 160, 24], [318, 118, 17], [402, 172, 27], [278, 206, 13], [492, 104, 14]];

/** Move the lens over the leaf to see where the network looks. */
export function LeafScene() {
  const [all, setAll] = useState(false);
  const [lens, setLens] = useState({ x: 200, y: 160 });

  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse());
    setLens({ x: Math.max(20, Math.min(580, p.x)), y: Math.max(20, Math.min(290, p.y)) });
  };

  // Sweeps the lens along the leaf until someone takes hold of it
  const clock = useRef(0);
  const demo = useDemo(() => {
    clock.current += 0.022;
    setLens({ x: 330 + Math.cos(clock.current) * 200, y: 155 + Math.sin(clock.current * 2) * 38 });
  }, 33);

  return (
    <div ref={demo.ref}>
      <svg className="art leaf-art" viewBox="0 0 600 310" onPointerMove={move} onPointerDown={move} role="img"
        aria-label="A rice leaf with brown lesions. A lens shows a heatmap that glows over the lesions.">
        <defs>
          <radialGradient id="heat">
            <stop offset="0" stopColor="#ff2d1a" /><stop offset=".35" stopColor="#ff9a1f" />
            <stop offset=".6" stopColor="#ffe94a" /><stop offset=".8" stopColor="#4be3a0" stopOpacity=".8" />
            <stop offset="1" stopColor="#2b4bd6" stopOpacity="0" />
          </radialGradient>
          <clipPath id="leaf-clip"><path d={LEAF} /></clipPath>
          <clipPath id="lens-clip"><circle cx={lens.x} cy={lens.y} r={all ? 900 : 78} /></clipPath>
        </defs>
        <path d={LEAF} fill="#c9e265" />
        <g clipPath="url(#leaf-clip)">
          <path d="M16 232C160 150 380 96 588 108" strokeWidth="6" />
          <path d="M90 250C220 210 420 150 560 126M80 178C210 104 380 66 520 78" strokeWidth="3" opacity=".5" />
          {SPOTS.map(([x, y, r]) => (
            <g key={x} transform={`rotate(-16 ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx={r * 1.5} ry={r * 0.72} fill="#b0672c" strokeWidth="4" />
              <ellipse cx={x} cy={y} rx={r * 0.7} ry={r * 0.3} fill="#f1e8d0" stroke="none" />
            </g>
          ))}
        </g>
        <g clipPath="url(#lens-clip)">
          <g clipPath="url(#leaf-clip)" stroke="none">
            <path d={LEAF} fill="#2b4bd6" opacity=".88" />
            {SPOTS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r * 2.700} fill="url(#heat)" />)}
          </g>
        </g>
        <path d={LEAF} />
        {!all && (
          <g>
            <path d={`M${lens.x + 57} ${lens.y + 57}l44 44`} strokeWidth="18" />
            <circle cx={lens.x} cy={lens.y} r="78" strokeWidth="9" />
          </g>
        )}
      </svg>
      <div className="cap">
        <button type="button" className="btn quiet" aria-pressed={all} onClick={() => setAll((v) => !v)}>
          {all ? 'Use the lens' : 'Show the whole heatmap'}
        </button>
        <span>299 of 303 test photos correct</span>
      </div>
    </div>
  );
}
