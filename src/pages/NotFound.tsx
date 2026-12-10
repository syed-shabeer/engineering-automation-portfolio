import { usePageEffects } from '../hooks';
import { projects } from '../projects';

export default function NotFound({ path }: { path: string }) {
  usePageEffects('Page not found | Syed Shabeer Ahmed M');
  return (
    <section className="section">
      <h1>Page not found</h1>
      <p>
        There is no page at <code>{path}</code>. Try one of these instead:
      </p>
      <ul>
        <li>
          <a href="#/">Portfolio home</a>
        </li>
        {projects.map((p) => (
          <li key={p.slug}>
            <a href={`#${p.path}`}>{p.title}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
