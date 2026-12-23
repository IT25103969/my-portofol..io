import { useDemo } from '../../motion';
import { useState } from 'react';

const ARCHES = [0, 1, 2, 3, 4];

/** A hill-country viaduct for the tour booking platform. Send the train across. */
export function TrainScene() {
  const [run, setRun] = useState(0);
  const demo = useDemo(() => setRun((r) => r + 1), 7000);

  return (
    <div ref={demo.ref}>
      <svg className="art" viewBox="0 0 600 400" role="img" aria-label="A blue train crossing an arched stone viaduct in the hills">
        <defs><clipPath id="view"><rect x="3" y="3" width="594" height="394" rx="30" /></clipPath></defs>
        <g clipPath="url(#view)">
          <rect width="600" height="400" fill="#bfe3fb" />
          <circle cx="452" cy="86" r="42" fill="#ffc83a" />
          <path d="M-20 260C60 120 130 90 200 170c60-90 150-70 220 40 60-50 130-40 220 40v170H-20z" fill="#58bf7f" />
          <path d="M-20 330c120-80 250-40 340-10s180-30 300-50v150H-20z" fill="#2f8f58" />
          <g key={run} className={run ? 'train go' : 'train'}>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${i * 122} 128)`}>
                <path d="M-8 44h20" strokeWidth="7" />
                <rect x="6" y="0" width="110" height="54" rx={i === 2 ? 18 : 8} fill="#3f7fd0" />
                <path d="M8 36h106" stroke="#fff" strokeWidth="6" />
                {[18, 50, 82].map((x) => <rect key={x} x={x} y="11" width="22" height="16" rx="3" fill="#fff4c9" strokeWidth="4" />)}
                <circle cx="32" cy="57" r="8" fill="#5a6070" /><circle cx="90" cy="57" r="8" fill="#5a6070" />
              </g>
            ))}
          </g>
          <path fillRule="evenodd" fill="#d9a27c"
            d={`M-10 194H610V420H-10Z${ARCHES.map((i) => `M${14 + i * 118} 430V276a48 48 0 0 1 96 0V430Z`).join('')}`} />
          <path d="M-10 214H610" />
          <path d="M-20 400c30-50 60-50 84-14 26-44 66-36 80 4 40-30 60-10 70 20H-20zM420 410c20-40 50-44 72-14 24-46 70-44 130 14z" fill="#3fae6a" />
        </g>
        <rect x="3" y="3" width="594" height="394" rx="30" />
      </svg>
      <div className="cap">
        <button type="button" className="btn quiet" onClick={() => setRun((r) => r + 1)}>Send the next train</button>
      </div>
    </div>
  );
}
