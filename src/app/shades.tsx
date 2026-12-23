import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

/** "Shades on" is the site's dark theme. The colours live in styles/site.css. */
type Shades = { on: boolean; toggle: (e: React.MouseEvent) => void };

const Ctx = createContext<Shades>({ on: false, toggle: () => {} });
export const useShades = () => useContext(Ctx);

export function ShadesProvider({ children }: { children: ReactNode }) {
  // Starts off to match the prerendered page. The script in index.html has already set the colours.
  const [on, setOn] = useState(false);
  useEffect(() => setOn(document.documentElement.dataset.shades === 'on'), []);

  const toggle = useCallback((e: React.MouseEvent) => {
    const apply = () => {
      const next = document.documentElement.dataset.shades !== 'on';
      if (next) document.documentElement.dataset.shades = 'on';
      else delete document.documentElement.dataset.shades;
      try {
        localStorage.setItem('shades', next ? 'on' : 'off');
      } catch {
        /* storage unavailable: the choice lasts for this visit only */
      }
      flushSync(() => setOn(next));
    };

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm || !document.startViewTransition) return apply();

    // Open the new theme as a circle from whatever was clicked
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(
      () =>
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
        ),
      () => {},
    );
  }, []);

  return <Ctx.Provider value={{ on, toggle }}>{children}</Ctx.Provider>;
}
