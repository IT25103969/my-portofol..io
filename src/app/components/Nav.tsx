import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useShades } from '../shades';

const links = [
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Journey', id: 'journey' },
  { label: 'Notes', id: 'notes' },
  { label: 'Contact', id: 'contact' },
];

export function ShadesIcon() {
  return (
    <svg width="30" height="14" viewBox="0 0 30 14" fill="currentColor" aria-hidden="true">
      <path d="M0 1h30v3h-1.4c-.3 5.500-2.600 9-6.600 9-3.800 0-5.700-2.800-6.200-7h-1.600c-.5 4.200-2.400 7-6.200 7-4 0-6.300-3.500-6.600-9H0z" />
    </svg>
  );
}

/** Tracks which section currently crosses the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Nav() {
  const { on, toggle } = useShades();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // Hide while scrolling down, return on any upward scroll
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      if (scrollY > last + 6 && scrollY > 200) setHidden(true);
      else if (scrollY < last - 6 || scrollY <= 200) setHidden(false);
      last = scrollY;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    firstLink.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      menuBtn.current?.focus({ preventScroll: true });
    };
    // The menu button only exists on small screens, so a resize must not strand an open menu
    const wide = matchMedia('(min-width: 861px)');
    const onWide = () => wide.matches && setOpen(false);
    addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.body.style.overflow = '';
      removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <>
      <header className="nav" data-hidden={hidden && !open} onFocusCapture={() => setHidden(false)}>
        <a href="#top" className="brand" onClick={() => setOpen(false)}>Shihaz Shaheem</a>
        <nav aria-label="Primary" className="desk flex">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? 'location' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex">
          <button type="button" onClick={toggle} aria-pressed={on} aria-label="Shades (dark theme)">
            <ShadesIcon />
            <span className="desk">Shades</span>
          </button>
          <button
            ref={menuBtn}
            type="button"
            className="menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="sheet">
          {links.map((l, i) => (
            <a key={l.id} ref={i === 0 ? firstLink : undefined} href={`#${l.id}`} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
