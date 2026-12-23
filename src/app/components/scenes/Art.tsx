import { useEffect, useRef, useState, type RefObject } from 'react';
import { onScreen } from '../../motion';

/**
 * Lets artwork below the hero wait its turn: true once the element is within about a screen of view,
 * or once the page has loaded and gone quiet, so a sudden jump does not land on empty scenes.
 */
export function useNear(ref: RefObject<Element | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      if (!onScreen(es)) return;
      setNear(true);
      io.disconnect();
    }, { rootMargin: '120% 0px' });
    io.observe(ref.current!);

    let timer = 0;
    const later = () => { timer = window.setTimeout(() => setNear(true), 600); };
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!saving) {
      if (document.readyState === 'complete') later();
      else addEventListener('load', later, { once: true });
    }
    return () => {
      io.disconnect();
      clearTimeout(timer);
      removeEventListener('load', later);
    };
  }, [ref]);
  return near;
}

/** A Blender render placed inside an SVG scene. */
export function Art({ src, near, ...place }: { src: string; near: boolean } & React.SVGProps<SVGImageElement>) {
  return <image href={near ? src : undefined} preserveAspectRatio="none" {...place} />;
}

export function useScene() {
  const svg = useRef<SVGSVGElement>(null);
  return { svg, near: useNear(svg) };
}
