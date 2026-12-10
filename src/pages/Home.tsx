import { usePageEffects } from '../hooks';
import { GITHUB_URL, projects } from '../projects';
import { currentPath, scrollToSection } from '../router';

const focusAreas = [
  {
    title: 'Automotive paint shop engineering',
    text: 'Engineering the processes and equipment layouts that make up an automotive paint shop.',
  },
  {
    title: 'Digital factory modelling',
    text: 'Building digital models of production systems so designs and layouts can be reviewed before they reach the shop floor.',
  },
  {
    title: 'AI/ML and automation',
    text: 'Automating repetitive engineering work such as document checks, design-review measurements and data retrieval.',
  },
];

export default function Home() {
  usePageEffects('Syed Shabeer Ahmed M | Design-to-Manufacturing Engineer');

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <p className="hero-name">Syed Shabeer Ahmed M</p>
        <h1 id="hero-title">Design-to-Manufacturing Engineer</h1>
        <p className="hero-lead">
          Connecting product design to the factory floor, with a background in automotive paint shop
          engineering, digital factory modelling and AI/ML automation.
        </p>
        <ul className="chips" aria-label="Focus areas">
          <li>Paint shop engineering</li>
          <li>Digital factory modelling</li>
          <li>AI/ML &amp; automation</li>
        </ul>
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href="#/"
            onClick={(e) => {
              if (currentPath() === '/') {
                e.preventDefault();
                scrollToSection('projects');
              }
            }}
          >
            View projects
          </a>
          <a className="btn btn-secondary" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub profile<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="focus-title" className="section">
        <h2 id="focus-title">Engineering focus</h2>
        <div className="focus-grid">
          {focusAreas.map((f) => (
            <div className="card" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="section">
        <h2 id="projects-title">AI/ML &amp; Automation Projects</h2>
        <p className="section-intro">
          Four interactive demos that run entirely in your browser on fictional sample data. The
          applications they illustrate are developed in separate private repositories, and nothing
          from them is included here.
        </p>
        <ul className="project-grid">
          {projects.map((p) => (
            <li className="card project-card" key={p.slug}>
              <h3>{p.title}</h3>
              <p>{p.short}</p>
              <ul className="tags" aria-label="Topics">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a className="btn btn-primary" href={`#${p.path}`} aria-label={`Open demo: ${p.title}`}>
                Open demo
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-demos-title" className="section about-demos">
        <h2 id="about-demos-title">About these demos</h2>
        <ul>
          <li>All data is fictional and labelled &ldquo;Sample data&rdquo;.</li>
          <li>Outputs that are recorded or simulated are labelled as such.</li>
          <li>The demos make no performance, savings or production-deployment claims.</li>
        </ul>
      </section>
    </>
  );
}
