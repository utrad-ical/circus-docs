import type { ReactNode } from 'react';
import ReferencePermalinks from './ReferencePermalinks.tsx';
import styles from './Reference.module.css';

export const ReferenceNav = (props: {
  label: string;
  groups: { id: string; name: string }[];
}) => (
  <>
    <ReferencePermalinks />
    <nav className={styles.groups} aria-label={props.label}>
      {props.groups.map(group => (
        <a key={group.id} href={`#${group.id}`}>
          {group.name}
        </a>
      ))}
    </nav>
  </>
);

export const ReferenceEntry = (props: {
  id: string;
  badge?: string;
  signature: ReactNode;
  description: ReactNode;
  meta: ReactNode;
  children: ReactNode;
}) => {
  const { id, badge, signature, description, meta, children } = props;
  return (
    <details className={styles.entry} id={id}>
      <summary>
        {badge && (
          <span className={styles.badge} data-kind={badge}>
            {badge}
          </span>
        )}
        <span className={styles.signature}>{signature}</span>
        <span className={styles.desc}>{description}</span>
      </summary>
      <div className={styles.body}>
        <div className={styles.meta}>
          {meta}
          <a href={`#${id}`} data-pagefind-ignore>
            Permalink
          </a>
        </div>
        {children}
      </div>
    </details>
  );
};
