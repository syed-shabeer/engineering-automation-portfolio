import { useEffect } from 'react';
import { consumeScroll, scrollToSection } from './router';

let firstPage = true;

/** Sets the document title and, on client-side navigation, resets scroll and moves focus. */
export function usePageEffects(title: string): void {
  useEffect(() => {
    document.title = title;
    if (firstPage) {
      firstPage = false;
      return;
    }
    const target = consumeScroll();
    if (target) {
      scrollToSection(target);
      return;
    }
    window.scrollTo(0, 0);
    const h1 = document.querySelector<HTMLElement>('main h1');
    if (h1) {
      h1.setAttribute('tabindex', '-1');
      h1.focus({ preventScroll: true });
    }
  }, [title]);
}
