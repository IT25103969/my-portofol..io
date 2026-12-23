import { useEffect, useState, type ComponentType, type CSSProperties } from 'react';
import { Award } from 'lucide-react';
import { projects, type Project } from '../data/projects';
import { Jumpy } from './Jumpy';
import { Sheet } from './Sheet';
import { ParkingScene } from './scenes/ParkingScene';
import { LeafScene } from './scenes/LeafScene';
import { CitationScene } from './scenes/CitationScene';
import { VoiceScene } from './scenes/VoiceScene';
import { TrainScene } from './scenes/TrainScene';
import { HouseScene } from './scenes/HouseScene';

/** How each project is staged, keyed by project id. */
const stage: Record<number, { field: string; Scene: ComponentType; dark?: boolean }> = {
  1: { field: 'var(--sun)', Scene: ParkingScene },
  2: { field: 'var(--leaf)', Scene: LeafScene },
  3: { field: 'var(--pink)', Scene: CitationScene },
  4: { field: 'var(--sky)', Scene: VoiceScene },
  5: { field: 'var(--tomato)', Scene: TrainScene },
  6: { field: 'var(--night)', Scene: HouseScene, dark: true },
};

/** Lets other sections (the skills lab) open a case study. */
export const openProject = (id: number) => dispatchEvent(new CustomEvent('open-project', { detail: id }));

/** Cards stack, so keyboard focus can land on one that is covered. Scroll back to where it sits on top. */
function uncover(e: React.FocusEvent<HTMLElement>) {
  const card = e.currentTarget;
  if (getComputedStyle(card).position !== 'sticky' || !e.target.matches(':focus-visible')) return;
  const deck = card.parentElement!;
  const index = [...deck.children].indexOf(card);
  scrollTo({ top: deck.getBoundingClientRect().top + scrollY + index * card.offsetHeight, behavior: 'instant' });
}

function CaseStudy({ project: p }: { project: Project }) {
  return (
    <>
      {p.award && <p className="award"><Award className="shrink-0" aria-hidden="true" />{p.award}</p>}
      <div><h4>Problem</h4><p>{p.problem}</p></div>
      {p.myPart && <div><h4>My part</h4><p>{p.myPart}</p></div>}
      <div><h4>What I built</h4><ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul></div>
      <div><h4>Outcome</h4><p>{p.outcome}</p></div>
      <div><h4>Made with</h4><p>{p.tech.join(', ')}</p></div>
      {p.github && (
        <p>
          <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">
            View on GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}
    </>
  );
}

export function Work() {
  const [current, setCurrent] = useState<Project | null>(null);

  useEffect(() => {
    const open = (e: Event) => setCurrent(projects.find((p) => p.id === (e as CustomEvent<number>).detail) ?? null);
    addEventListener('open-project', open);
    return () => removeEventListener('open-project', open);
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="work-head">
        <h2 id="projects-heading"><Jumpy text="Six things I've made" /></h2>
        <p className="mt-4 text-xl">They run by themselves. Touch one to take over.</p>
      </div>
      <div className="deck">
        {projects.map((p) => {
          const { Scene, dark, field } = stage[p.id];
          return (
            <article key={p.id} className={`tile ${dark ? 'dark' : ''}`} style={{ '--field': field } as CSSProperties} onFocus={uncover}>
              <div className="words">
                <h3>{p.title}</h3>
                <p className="hook">{p.headline}</p>
                <button type="button" className="btn" onClick={() => setCurrent(p)}>
                  How it works<span className="sr-only">: {p.title}</span>
                </button>
              </div>
              <div className="scene"><Scene /></div>
            </article>
          );
        })}
      </div>
      {current && (
        <Sheet
          key={current.id}
          title={current.title}
          sub={`${current.role.split(' · ').join(', ')}, ${current.year}`}
          field={stage[current.id].field}
          dark={stage[current.id].dark}
          onClose={() => setCurrent(null)}
        >
          <CaseStudy project={current} />
        </Sheet>
      )}
    </section>
  );
}
