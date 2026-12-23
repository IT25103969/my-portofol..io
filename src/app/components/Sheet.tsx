import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { X } from 'lucide-react';

/** Bottom sheet for longer reads: case studies and notes. */
export function Sheet({ title, sub, field, dark, onClose, children }: {
  title: string; sub?: string; field: string; dark?: boolean; onClose: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    const from = document.activeElement as HTMLElement | null;
    if (!d.open) d.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      from?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`case ${dark ? 'dark' : ''}`}
      style={{ '--field': field } as CSSProperties}
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <header>
        <div>
          <h3 id="sheet-title">{title}</h3>
          {sub && <p className="mt-3 font-semibold">{sub}</p>}
        </div>
        <button type="button" className="close" aria-label="Close" onClick={() => ref.current?.close()}><X aria-hidden="true" /></button>
      </header>
      <div className="body">{children}</div>
    </dialog>
  );
}
