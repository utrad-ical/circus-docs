'use client';

import { useEffect } from 'react';

// A link to a <details> element scrolls to it but leaves it closed.
const ReferencePermalinks = () => {
  useEffect(() => {
    const openTarget = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.scrollIntoView();
      }
    };
    openTarget();
    window.addEventListener('hashchange', openTarget);
    return () => window.removeEventListener('hashchange', openTarget);
  }, []);
  return null;
};

export default ReferencePermalinks;
