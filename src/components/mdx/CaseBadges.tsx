import type { CSSProperties } from 'react';
import styles from './CaseBadges.module.css';

// Match the example project in the screenshots.
const tagColors: Record<string, string> = {
  Teaching: '#da820b',
  'Follow-up': '#158363'
};

const statusColors = {
  Draft: 'var(--muted)',
  Review: '#67d3e9',
  Returned: 'var(--warning)',
  Revised: '#ab80df',
  Verified: '#3972bf',
  Rejected: 'var(--danger)',
  Approved: 'var(--success)'
};

export const Tag = ({
  children,
  color
}: {
  children: string;
  color?: string;
}) => (
  <span
    className={styles.tag}
    style={
      {
        '--tag-color': color ?? tagColors[children] ?? 'var(--theme)'
      } as CSSProperties
    }
  >
    {children}
  </span>
);

export const RevisionStatus = ({
  children
}: {
  children: keyof typeof statusColors;
}) => (
  <span
    className={styles.status}
    style={{ '--tag-color': statusColors[children] } as CSSProperties}
  >
    {children}
  </span>
);
