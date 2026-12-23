import { useDemo } from '../../motion';
import { useState, type CSSProperties } from 'react';

const SOURCES = [
  'Lease signed. Term ends 31 March.',
  'Parking rules for tenants.',
  'Amendment. Term now ends 31 May.',
];

/** Tap a citation and its source steps forward. */
export function CitationScene() {
  const [on, setOn] = useState(3);
  const mark = { '--mark': '#ffc83a' } as CSSProperties;
  const Cite = ({ n }: { n: number }) => (
    <button type="button" className="cite" aria-pressed={on === n} aria-label={`Source ${n}`} onClick={() => setOn(n)}>{n}</button>
  );
  const demo = useDemo(() => setOn((n) => (n % 3) + 1), 2600);

  return (
    <div ref={demo.ref} style={mark}>
      <div className="papers">
        {SOURCES.map((s, i) => (
          <button key={s} type="button" className="sheet-btn" aria-pressed={on === i + 1} onClick={() => setOn(i + 1)}>
            <b>{i + 1}</b>{s}
          </button>
        ))}
      </div>
      <div className="answer">
        <p>
          The lease ends on 31 May <Cite n={3} />. The original date was 31 March <Cite n={1} />, but the
          amendment replaced it.
        </p>
      </div>
      <p className="cap">
        {on === 2 ? 'Source 2 was read but not cited: it doesn’t answer the question.' : 'Tap a citation to check it against its source.'}
      </p>
    </div>
  );
}
