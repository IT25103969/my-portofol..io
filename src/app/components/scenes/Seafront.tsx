const TOWERS = [
  // x, width, height: flat silhouettes, kept quiet so the name stays readable
  [0, 90, 120], [84, 60, 190], [140, 110, 90], [244, 54, 230], [292, 80, 150], [366, 120, 80],
  [480, 60, 170], [534, 90, 110], [618, 50, 205], [662, 110, 130], [766, 70, 75], [830, 64, 160],
  [888, 100, 100], [982, 56, 240], [1032, 84, 175], [1110, 110, 95], [1214, 60, 215], [1268, 90, 140],
  [1352, 70, 185], [1416, 100, 105], [1510, 90, 160],
];

/** The Colombo seafront behind the hero. Day and night colours come from CSS. */
export function Seafront() {
  return (
    <div className="seafront" aria-hidden="true">
      <div className="disc" />
      <svg className="stars" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMin slice">
        {[[90, 90], [250, 150], [420, 60], [560, 190], [700, 110], [905, 70], [1010, 210], [1420, 80], [1530, 190], [1350, 40], [160, 260], [800, 250]].map(([x, y], i) => (
          <path key={x} style={{ animationDelay: `${-i * 0.7}s` }} transform={`translate(${x} ${y}) scale(${i % 3 ? 0.7 : 1.2})`} d="M0-12C1-3 3-1 12 0 3 1 1 3 0 12-1 3-3 1-12 0-3-1-1-3 0-12z" />
        ))}
        <path className="shooting" d="M0 0l-130-44 124 56z" />
      </svg>
      <svg className="clouds" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMin slice">
        <path d="M60 210h230c30 0 34-42 2-46-4-44-66-54-86-18-28-22-66-4-62 28-40-8-84 0-84 36z" />
        <path d="M1330 330h210c28 0 30-38 2-42-6-38-58-46-78-14-24-18-58-4-56 24-36-6-78 2-78 32z" />
      </svg>
      <svg className="skyline" viewBox="0 0 1600 250" preserveAspectRatio="xMidYMax slice">
        {TOWERS.map(([x, w, h], i) => (
          <g key={x}>
            <rect className={i % 2 ? 'near' : 'far'} x={x} y={250 - h} width={w} height={h + 4} rx="4" />
            {Array.from({ length: Math.floor((h - 24) / 24) }, (_, r) =>
              [0.28, 0.62].map((c, k) =>
                (i * 7 + r * 5 + k * 3) % 4 < 2 ? (
                  <rect key={`${r}-${k}`} className={(i + r + k) % 5 ? 'win' : 'win blink'} style={{ animationDelay: `${-((i * 3 + r * 2) % 9)}s` }} x={x + w * c} y={250 - h + 16 + r * 24} width="8" height="11" />
                ) : null,
              ),
            )}
          </g>
        ))}
      </svg>
      <svg className="lotus art" viewBox="0 0 160 560">
        <path d="M80 74V6" />
        <path d="M66 560l5-330h18l5 330z" fill="#e9e4d6" />
        <path d="M52 560c12-60 14-140 14-140h28s2 80 14 140z" fill="#58bf7f" />
        <path d="M71 236c-30-10-46-26-48-52h114c-2 26-18 42-48 52z" fill="#58bf7f" />
        <path className="petals" d="M23 184C10 140 34 110 48 96c2 14 6 22 12 28 2-24 10-40 20-52 10 12 18 28 20 52 6-6 10-14 12-28 14 14 38 44 25 88z" fill="#e85a9b" />
        <path d="M60 124c-4 22-2 42 4 60M100 124c4 22 2 42-4 60" />
      </svg>
      <svg className="birds" viewBox="0 0 160 70">
        {[[20, 40], [62, 18], [70, 56], [118, 34]].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path style={{ animationDelay: `${-i * 0.17}s` }} d="M-16-6Q-7-10 0 2 7-10 16-6" />
          </g>
        ))}
      </svg>
      <div className="shore" />
      <svg className="sea" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMin slice">
        <path d="M900 60q20-14 40 0t40 0 40 0M1180 130q20-14 40 0t40 0M700 200q20-14 40 0t40 0 40 0M1380 60q20-14 40 0t40 0M60 34q20-14 40 0t40 0M480 40q20-14 40 0t40 0" />
      </svg>
      {/* An oruwa, the outrigger sailing canoe of the west coast */}
      <svg className="boat art" viewBox="0 0 170 170">
        <path d="M84 118V14" />
        <path d="M84 16C132 34 146 76 138 108L84 112z" fill="#ff6b4a" />
        <path d="M84 48l52 10" />
        <path d="M22 120h128c-6 22-20 30-38 30H58c-18 0-30-10-36-30z" fill="#d9885f" />
        <path d="M6 160h108M44 150v10M92 150v10" />
      </svg>
    </div>
  );
}

/** The coastal line. Runs past under the name every so often. */
export function CoastTrain() {
  return (
    <svg className="coast-train art" viewBox="0 0 500 66" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${i * 124} 0)`}>
          <path d="M-8 42h22" strokeWidth="6" />
          <rect x="6" y="4" width="110" height="48" rx={i === 3 ? 16 : 7} fill="#3f7fd0" strokeWidth="4" />
          <path d="M8 38h106" stroke="#fff" strokeWidth="5" />
          {[17, 50, 83].map((x) => <rect key={x} x={x} y="13" width="21" height="15" rx="3" fill="#ffe9a3" strokeWidth="3" />)}
          <circle cx="32" cy="55" r="7" fill="#5a6070" strokeWidth="4" /><circle cx="90" cy="55" r="7" fill="#5a6070" strokeWidth="4" />
        </g>
      ))}
    </svg>
  );
}
