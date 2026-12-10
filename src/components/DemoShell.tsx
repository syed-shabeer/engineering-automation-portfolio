import type { ReactNode } from 'react';
import { usePageEffects } from '../hooks';
import { projects } from '../projects';
import { SampleBadge } from './common';

interface Props {
  slug: string;
  title: string;
  problem: ReactNode;
  action: ReactNode;
  result: ReactNode;
  /** Extra badges shown beside "Sample data", e.g. "Recorded example". */
  badges?: ReactNode;
  notice?: ReactNode;
  children: ReactNode;
}

export function DemoShell({ slug, title, problem, action, result, badges, notice, children }: Props) {
  usePageEffects(`${title} | Syed Shabeer Ahmed M`);
  const others = projects.filter((p) => p.slug !== slug);

  return (
    <article className="demo">
      <nav aria-label="Breadcrumb" className="crumbs">
        <a href="#/">Home</a>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{title}</span>
      </nav>

      <header className="demo-head">
        <div className="badges">
          <SampleBadge />
          {badges}
        </div>
        <h1>{title}</h1>
        <dl className="qa">
          <div>
            <dt>What engineering problem does this solve?</dt>
            <dd>{problem}</dd>
          </div>
          <div>
            <dt>What does the user do?</dt>
            <dd>{action}</dd>
          </div>
          <div>
            <dt>What result does the app produce?</dt>
            <dd>{result}</dd>
          </div>
        </dl>
        {notice && <p className="notice">{notice}</p>}
      </header>

      <section aria-labelledby="try-heading" className="try">
        <h2 id="try-heading">Try it</h2>
        {children}
      </section>

      <nav aria-label="Other demos" className="other-demos">
        <h2>Other demos</h2>
        <ul>
          {others.map((p) => (
            <li key={p.slug}>
              <a href={`#${p.path}`}>{p.title}</a>
            </li>
          ))}
        </ul>
        <a href="#/" className="back-home">
          Back to portfolio home
        </a>
      </nav>
    </article>
  );
}
