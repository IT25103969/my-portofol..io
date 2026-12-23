import { useEffect, useRef, useState, type RefObject } from 'react';
import { onScreen } from '../../motion';

/** True once the element is within about a screen of view, so artwork further down waits its turn to download. */
export function useNear(ref: RefObject<Element | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      if (!onScreen(es)) return;
      setNear(true);
      io.disconnect();
    }, { rootMargin: '120% 0px' });
    io.observe(ref.current!);
    return () => io.disconnect();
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
