import { useEffect } from 'react';
import { useLocation } from 'react-router';

// Scrolls to the top on page change, or to #section links like /products/kangarobe#results.
export function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
