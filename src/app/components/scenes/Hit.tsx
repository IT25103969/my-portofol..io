import type { ReactNode } from 'react';

/** An SVG group that behaves as a toggle button for mouse, touch and keyboard. */
export function Hit({ label, pressed, onPress, className, children }: {
  label: string; pressed: boolean; onPress: () => void; className?: string; children: ReactNode;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={pressed}
      className={className}
      onClick={onPress}
      onKeyDown={(e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        onPress();
      }}
    >
      {children}
    </g>
  );
}
