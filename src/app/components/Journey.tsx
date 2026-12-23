import { useEffect, useRef } from 'react';
import { Jumpy } from './Jumpy';

// One carriage each, newest first. Projects live in Work.
// Add internships, hackathons or certifications here as they happen.
const milestones = [
  { when: 'Now', title: 'Co-founder and CEO, AlchemyX Global', text: 'Putting retrieval, agents and automation to work in day-to-day business.', paint: '#3f7fd0' },
  { when: 'Now', title: 'BSc (Hons) Information Technology', text: 'SLIIT, specialising in Artificial Intelligence.', paint: '#e0503a' },
  { when: '2026', title: 'Certificate of Excellence', text: 'For ParkPulse: architecture, real-time engineering and practical AI.', paint: '#2f8f58' },
];

function Wheels() {
  return (
    <div className="wheels" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <svg key={i} className="art" viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#5a6070" /><path d="M30 8v44M8 30h44" /></svg>
      ))}
    </div>
  );
}

/** Scrolling drives the train through hill country. */
export function Journey() {
  const section = useRef<HTMLElement>(null);
  const train = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = section.current!;
    let frame = 0;
    const place = () => {
      frame = 0;
      const span = el.offsetHeight - innerHeight;
      const p = Math.max(0, Math.min(1, -el.getBoundingClientRect().top / span));
      const from = innerWidth * 0.42;
      const to = innerWidth * 0.95 - train.current!.scrollWidth;
      const x = from + (to - from) * p;
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--turn', `${x / 0.5}deg`);
      el.style.setProperty('--p', String(p));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(place); };
    place();
    document.fonts.ready.then(place);
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);

  // Tabbing to the last carriage has to bring the train with it
  const arrive = () => {
    const el = section.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    scrollTo({ top: el.offsetTop + el.offsetHeight - innerHeight, behavior: 'instant' });
  };

  return (
    <section id="journey" ref={section} aria-labelledby="journey-heading" className="journey">
      <div className="view">
        <h2 id="journey-heading"><Jumpy text="All aboard" /></h2>
        <svg className="sky" viewBox="0 0 1300 200" aria-hidden="true">
          <path d="M60 130h180c24 0 26-34 2-38-4-36-54-44-70-14-22-18-54-4-50 22-32-6-68 0-62 30zM620 90h150c20 0 22-28 2-32-4-30-44-36-58-12-18-14-44-4-42 18-26-4-56 0-52 26zM1070 170h170c22 0 24-32 2-36-4-34-50-40-66-14-20-16-50-4-46 20-30-4-64 0-60 30z" />
        </svg>
        <svg className="hills back" viewBox="0 0 2400 400" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
          <path d="M0 400V240C160 90 300 60 460 200 600 40 800 30 960 210c160-120 300-110 440 10 180-190 380-170 520 0 140-90 320-70 480 40v140z" />
        </svg>
        <svg className="hills front art" viewBox="0 0 3000 300" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
          <path d="M-10 310V170c220-120 420-90 640-10s420-80 680-40 400 90 640 10 420-90 640-10 280 40 430 0v190z" fill="var(--hill)" />
          {/* tea rows and palms */}
          <path d="M80 200q160-60 340-10M60 240q200-60 420 0M1000 190q180-60 380-6M980 230q220-60 460 4M2060 190q180-60 380-6M2040 232q220-60 460 4" strokeWidth="4" opacity=".45" />
          {[760, 1720, 2640].map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path d="M0 190C6 130 2 90 14 40" strokeWidth="16" /><path d="M0 190C6 130 2 90 14 40" stroke="#d9885f" strokeWidth="7" />
              <path d="M14 42C-10 6-46 14-60 44-34 34-12 36 14 42zM14 42C38 6 76 14 90 44 64 34 40 36 14 42zM14 42C4 10 20-14 44-20 40 6 32 28 14 42zM14 42C-6 24-24-2-20-24 4-16 16 12 14 42z" fill="#2f8f58" />
            </g>
          ))}
        </svg>
        <div className="rail" aria-hidden="true" />
        <ol ref={train} className="long-train">
          <li className="loco" aria-hidden="true">
            <svg className="art" viewBox="0 0 330 300">
              <path className="puff amb" d="M66 40a22 22 0 0 1 40-18 26 26 0 0 1 44 20 18 18 0 0 1-10 34H74a19 19 0 0 1-8-36z" fill="#fff" />
              <path d="M84 150V96h34v54" fill="#5a6070" /><path d="M74 96h54" strokeWidth="12" />
              <path d="M196 104h122v150H196z" fill="#ffc83a" /><path d="M184 100h146" strokeWidth="14" />
              <rect x="220" y="126" width="72" height="58" rx="8" fill="#cfe6f7" />
              <path d="M52 146h144v108H52q-26-54 0-108z" fill="#ff6b4a" /><circle cx="44" cy="182" r="15" fill="#fff4c9" />
              <path d="M36 254H8l22-34M96 146v108M150 146v108" />
            </svg>
            <Wheels />
          </li>
          {milestones.map((m) => (
            <li key={m.title} style={{ '--paint': m.paint } as React.CSSProperties}>
              <div className="body">
                <div className="pane">
                  <p className="when">{m.when}</p>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </div>
              <Wheels />
            </li>
          ))}
          <li style={{ '--paint': '#5b57b8' } as React.CSSProperties}>
            <div className="body">
              <div className="pane">
                <h3>This seat is free</h3>
                <p>Internship or collaboration?</p>
                <a href="#contact" className="btn" onFocus={(e) => e.currentTarget.matches(':focus-visible') && arrive()}>Hop on</a>
              </div>
            </div>
            <Wheels />
          </li>
        </ol>
      </div>
    </section>
  );
}
