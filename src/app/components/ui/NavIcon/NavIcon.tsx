import { useId, type ReactNode } from 'react';
import styles from './NavIcon.module.css';
import { EYE, GATE, GHOST, HAT, HOURGLASS, SCROLL } from './navIconParts';

// The menu's icons, as Spellcast's: each one drawn in its parts, which move in place when what
// holds it (a link, a button) is hovered, and stay so while its section is open.
export type NavIconName = 'gate' | 'eye' | 'scroll' | 'hourglass' | 'hat' | 'ghost';

interface NavIconProps {
  name: NavIconName;
  // Its section is open: it stays as it is on hover.
  active?: boolean;
  className?: string;
}

// Drawn as Font Awesome draws its icons (same size and color), on its own square grid.
const Svg = ({ name, viewBox, active, className, children }: { name: string; viewBox: string; active: boolean; className: string; children: ReactNode }) => (
  <svg
    className={`svg-inline--fa ${styles.icon} ${active ? styles.active : ''} ${className}`}
    viewBox={viewBox}
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    data-testid={`nav-icon-${name}`}
    data-active={active || undefined}
  >
    {children}
  </svg>
);

// A mask cutting its holes out of a part: they move in it (a hole can't move as a part of its own).
const useMaskId = (prefix: string) => `${prefix}-${useId().replace(/:/g, '')}`;
const Holes = ({ id, d, className, viewBox }: { id: string; d: string; className: string; viewBox: string }) => {
  const [x, y, w, h] = viewBox.split(' ').map(Number);
  return (
    <mask id={id} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
      <rect x={x} y={y} width={w} height={h} fill="white" />
      <path className={className} d={d} fill="black" />
    </mask>
  );
};

export function NavIcon({ name, active = false, className = '' }: NavIconProps) {
  const id = useMaskId(name);
  const svg = (viewBox: string, children: ReactNode) => <Svg name={name} viewBox={viewBox} active={active} className={className}>{children}</Svg>;
  switch (name) {
    // Home: the dungeon's gate; its portcullis rises.
    case 'gate':
      return svg(GATE.viewBox, <>
        <path d={GATE.stones} />
        <path className={styles.bars} d={GATE.bars} data-testid="nav-icon-gate-bars" />
      </>);
    // Live: the eye; its pupil glances aside and back.
    case 'eye':
      return svg(EYE.viewBox, <>
        <path d={EYE.body} />
        <path className={styles.pupil} d={EYE.pupil} data-testid="nav-icon-eye-pupil" />
      </>);
    // The catalog: the scroll; its roll unrolls a little more of it.
    case 'scroll':
      return svg(SCROLL.viewBox, <>
        <path d={SCROLL.curl} />
        <path className={styles.sheet} d={SCROLL.sheet} />
        <path className={styles.roll} d={SCROLL.roll} data-testid="nav-icon-scroll-roll" />
      </>);
    // The schedule: the hourglass; its sand runs down (the glass empties above, fills below).
    case 'hourglass': {
      const [x, y, w, h] = HOURGLASS.viewBox.split(' ').map(Number);
      return svg(HOURGLASS.viewBox, <>
        <defs>
          <mask id={id} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
            <rect x={x} y={y} width={w} height={h} fill="white" />
            <path className={styles.emptyTop} d={HOURGLASS.emptyTop} fill="black" data-testid="nav-icon-hourglass-empty" />
            <path className={styles.emptyBottom} d={HOURGLASS.emptyBottom} fill="black" />
          </mask>
        </defs>
        <path className={`${styles.maskedBody} ${styles.maskedOnce}`} d={HOURGLASS.frame} mask={`url(#${id})`} />
      </>);
    }
    // Collaborating: the wizard's hat; the star cut in it twinkles.
    case 'hat':
      return svg(HAT.viewBox, <>
        <defs><Holes id={id} d={HAT.star} className={styles.star} viewBox={HAT.viewBox} /></defs>
        <path className={`${styles.maskedBody} ${styles.maskedLoop}`} d={HAT.hat} mask={`url(#${id})`} data-testid="nav-icon-hat-hat" />
        <path d={HAT.brim} />
      </>);
    // In a room: the ghost; its eyes look about.
    case 'ghost':
      return svg(GHOST.viewBox, <>
        <defs><Holes id={id} d={GHOST.eyes} className={styles.eyes} viewBox={GHOST.viewBox} /></defs>
        <path className={`${styles.maskedBody} ${styles.maskedLoop}`} d={GHOST.body} mask={`url(#${id})`} data-testid="nav-icon-ghost-body" />
      </>);
  }
}
