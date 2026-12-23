import { useDemo } from '../../motion';
import { useState } from 'react';
import { Art, useScene } from './Art';
import hills from '../../../assets/3d/hills.webp';
import coaches from '../../../assets/3d/coast3-day.webp';
import bridge from '../../../assets/3d/bridge.webp';

/** A hill-country viaduct for the tour booking platform. Send the train across. */
export function TrainScene() {
  const [run, setRun] = useState(0);
  const { svg, near } = useScene();
  const demo = useDemo(() => setRun((r) => r + 1), 7000);

  return (
    <div ref={demo.ref}>
      <svg ref={svg} className="art" viewBox="0 0 600 400" role="img" aria-label="A blue train crossing an arched stone viaduct in the hills">
        <defs><clipPath id="view"><rect x="3" y="3" width="594" height="394" rx="30" /></clipPath></defs>
        <g clipPath="url(#view)">
          <rect width="600" height="400" fill="#bfe3fb" />
          <Art src={hills} near={near} width="600" height="400" />
          <g key={run} className={run ? 'train go' : 'train'}>
            <Art src={coaches} near={near} x="-4" y="121" width="384" height="72" />
          </g>
          <Art src={bridge} near={near} width="600" height="400" />
        </g>
        <rect x="3" y="3" width="594" height="394" rx="30" />
      </svg>
      <div className="cap">
        <button type="button" className="btn quiet" onClick={() => setRun((r) => r + 1)}>Send the next train</button>
      </div>
    </div>
  );
}
