import { Suspense, lazy, useRef } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { GITHUB_URL } from './projects';
import { currentPath, requestScroll, scrollToSection, useHashPath } from './router';

const demoRoutes: Record<string, LazyExoticComponent<ComponentType>> = {
  '/rfq-comparison': lazy(() => import('./demos/rfq/RfqDemo')),
  '/cad-pilot': lazy(() => import('./demos/cad/CadDemo')),
  '/dtm-door-review': lazy(() => import('./demos/dtm/DtmDemo')),
  '/email-archive': lazy(() => import('./demos/email/EmailDemo')),
};

export default function App() {
  const path = useHashPath();
  const mainRef = useRef<HTMLElement>(null);
  const Demo = Object.hasOwn(demoRoutes, path) ? demoRoutes[path] : undefined;

  let page;
  if (path === '/') page = <Home />;
  else if (Demo) page = <Demo />;
  else page = <NotFound path={path} />;

  return (
    <>
      <a
        className="skip-link"
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to main content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#/">
            Syed Shabeer Ahmed M
          </a>
          <nav aria-label="Main">
            <ul>
              <li>
                <a
                  href="#/"
                  aria-current={path === '/' ? 'page' : undefined}
                  onClick={(e) => {
                    if (currentPath() === '/') {
                      e.preventDefault();
                      window.scrollTo(0, 0);
                    }
                  }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    if (currentPath() === '/') {
                      scrollToSection('projects');
                    } else {
                      requestScroll('projects');
                      window.location.hash = '#/';
                    }
                  }}
                >
                  Projects
                </a>
              </li>
              <li>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  GitHub<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main" ref={mainRef} tabIndex={-1} className="container">
        <Suspense fallback={<p role="status">Loading demo…</p>}>{page}</Suspense>
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>&copy; 2026 Syed Shabeer Ahmed M. All demos use fictional sample data.</p>
        </div>
      </footer>
    </>
  );
}
