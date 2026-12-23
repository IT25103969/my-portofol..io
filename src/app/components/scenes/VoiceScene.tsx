import { useDemo } from '../../motion';
import { useState } from 'react';

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg className="art" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill={ok ? '#58bf7f' : '#ff6b4a'} strokeWidth="4" />
      <path d={ok ? 'M12 21l6 6 11-13' : 'M13 13l14 14M27 13L13 27'} />
    </svg>
  );
}

/** Two independent checks must agree before anything lands on the order. */
export function VoiceScene() {
  const [clear, setClear] = useState(true);
  const [picked, setPicked] = useState('');
  const say = (c: boolean) => { setClear(c); setPicked(''); };
  const line = clear ? '2 × Paracetamol 500 mg' : picked;

  const demo = useDemo(() => say(!clear), 3800);

  return (
    <div ref={demo.ref}>
      <div className="cap">
        <button type="button" className={`btn ${clear ? '' : 'quiet'}`} aria-pressed={clear} onClick={() => say(true)}>Say it clearly</button>
        <button type="button" className={`btn ${clear ? 'quiet' : ''}`} aria-pressed={!clear} onClick={() => say(false)}>Mumble it</button>
      </div>
      <div className="pos">
        <div className="said">
          <p className="bubble">{clear ? '“Two paracetamol, five hundred milligrams”' : '“One amoxi… cillin, two-fifty? Five?”'}</p>
          <svg className="art" viewBox="0 0 100 130" aria-hidden="true">
            <rect x="28" y="6" width="44" height="74" rx="22" fill="#ff6b4a" />
            <path d="M30 32h16M30 48h16M12 56c0 50 76 50 76 0M50 94v28M28 124h44" />
          </svg>
        </div>
        <div className="checks" aria-live={demo.live}>
          <p className="check"><Mark ok={clear} />{clear ? 'Matcher agrees' : 'Matcher says 250 mg'}</p>
          <p className="check"><Mark ok={clear} />{clear ? 'Reranker agrees' : 'Reranker says 500 mg'}</p>
        </div>
        <div className="receipt">
          <b>Order</b>
          {line ? <p key={line} className="line">{line}</p> : (
            <>
              <p>The checks disagree. You pick:</p>
              <div className="pick">
                {['250 mg', '500 mg'].map((s) => (
                  <button key={s} type="button" onClick={() => setPicked(`1 × Amoxicillin ${s}`)}>Amoxicillin {s}</button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
