import { useEffect, useState } from 'react';

/** Normalises location.hash ("#/rfq-comparison?x=1") to "/rfq-comparison". */
export function currentPath(): string {
  const raw = window.location.hash.replace(/^#/, '');
  const path = raw.split('?')[0].split('#')[0] || '/';
  const withSlash = path.startsWith('/') ? path : `/${path}`;
  return withSlash.length > 1 ? withSlash.replace(/\/+$/, '') || '/' : withSlash;
}

export function useHashPath(): string {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const onChange = () => setPath(currentPath());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}

let pendingScroll: string | null = null;

/** Ask the next page render to scroll to an element id (used by the "Projects" nav link). */
export function requestScroll(id: string): void {
  pendingScroll = id;
}

export function consumeScroll(): string | null {
  const id = pendingScroll;
  pendingScroll = null;
  return id;
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: 'start' });
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
