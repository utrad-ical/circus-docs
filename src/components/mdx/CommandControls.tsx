'use client';

import styles from './CliCommand.module.css';

const setAllOpen = (open: boolean) => {
  const entries = Array.from(
    document.querySelectorAll<HTMLDetailsElement>('details[id^="circus-cli-"]')
  );
  // Keep the current command in view when earlier entries change height.
  const top = parseFloat(getComputedStyle(entries[0]).scrollMarginTop);
  const current = entries.find(
    entry => entry.getBoundingClientRect().bottom > top
  );
  const before = current?.getBoundingClientRect().top ?? top;
  for (const entry of entries) entry.open = open;
  if (current) {
    const offset = open ? before : Math.max(top, before);
    window.scrollBy(0, current.getBoundingClientRect().top - offset);
  }
};

const CommandControls = () => (
  <div className={styles.controls}>
    {[true, false].map(expand => {
      const label = expand ? 'Expand all' : 'Collapse all';
      return (
        <button
          key={label}
          type="button"
          title={label}
          aria-label={label}
          onClick={() => setAllOpen(expand)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d={
                expand
                  ? 'M6 9l6-6 6 6M6 15l6 6 6-6'
                  : 'M6 3l6 6 6-6M6 21l6-6 6 6'
              }
            />
          </svg>
        </button>
      );
    })}
  </div>
);

export default CommandControls;
