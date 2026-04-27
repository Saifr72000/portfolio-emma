import { Link } from 'react-router-dom';

export default function ProjectCard({ project }) {
  const { slug, title, tagline, role, year } = project;

  return (
    <Link to={`/projects/${slug}`} className="project-card" aria-label={`View project: ${title}`}>
      <div className="project-card__image">
        <img
          src={`https://placehold.co/800x533/EDEBE7/6B6A67?text=${encodeURIComponent(title)}`}
          alt={`${title} project preview`}
          loading="lazy"
        />
      </div>
      <div className="project-card__body">
        <p className="project-card__meta">
          {role} &middot; {year}
        </p>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__tagline">{tagline}</p>
        <span className="project-card__link">
          View project <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}
