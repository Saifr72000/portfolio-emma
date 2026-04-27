import { useParams, Link, Navigate } from 'react-router-dom';
import projects from '../data/projects';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const { title, tagline, role, year, context, overview, process, responsibilities, outcome } =
    project;

  return (
    <main>
      {/* Hero */}
      <section className="project-detail__hero">
        <div className="container">
          <Link to="/projects" className="project-detail__back">
            <span aria-hidden="true">←</span> All projects
          </Link>
          <h1 className="project-detail__title">{title}</h1>
          <p className="project-detail__tagline">{tagline}</p>
          <div className="project-detail__meta">
            <div className="meta-item">
              <p className="meta-item__label">Role</p>
              <p className="meta-item__value">{role}</p>
            </div>
            <div className="meta-item">
              <p className="meta-item__label">Year</p>
              <p className="meta-item__value">{year}</p>
            </div>
            <div className="meta-item">
              <p className="meta-item__label">Context</p>
              <p className="meta-item__value">{context}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cover image */}
      <div className="container" style={{ paddingTop: '2.5rem' }}>
        <div
          style={{
            width: '100%',
            aspectRatio: '3 / 2',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
          }}
        >
          <img
            src={`https://placehold.co/1100x733/EDEBE7/6B6A67?text=${encodeURIComponent(title)}`}
            alt={`${title} project cover`}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* Overview */}
      <section className="project-detail__section">
        <div className="container">
          <h2>Overview</h2>
          <div
            className="project-detail__overview"
            style={{ maxWidth: '680px' }}
          >
            {overview.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="project-detail__section">
        <div className="container">
          <h2>Process</h2>
          <div className="process-list">
            {process.map((step, i) => (
              <div key={i} className="process-step">
                <span className="process-step__number" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="process-step__phase">{step.phase}</h3>
                  <p className="process-step__desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsibilities */}
      <section className="project-detail__section">
        <div className="container">
          <h2>My Responsibilities</h2>
          <ul className="resp-list" style={{ maxWidth: '640px' }}>
            {responsibilities.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Outcome */}
      <section className="project-detail__section">
        <div className="container">
          <h2>Outcome</h2>
          <p style={{ maxWidth: '640px', color: 'var(--ink-muted)' }}>{outcome}</p>
        </div>
      </section>

      {/* Nav to other projects */}
      <section className="project-detail__section" style={{ paddingBottom: '5rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <Link to="/projects" className="text-link">
            ← Back to all projects
          </Link>
        </div>
      </section>
    </main>
  );
}
