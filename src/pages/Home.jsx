import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';

const tools = [
  'Figma',
  'Adobe XD',
  'Adobe Illustrator',
  'Adobe Photoshop',
  'Adobe InDesign',
  'Miro',
  'Notion',
  'Maze',
  'Optimal Workshop',
  'ProtoPie',
];

const selectedProjects = projects.filter((p) => p.slug === 'jobpulse' || p.slug === 'communi');

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <div className="hero__text">
              <p className="hero__eyebrow">Interaction Designer · Norway</p>
              <h1 className="hero__headline">
                Designing experiences <em>worth</em> using.
              </h1>
              <p className="hero__bio">
                I'm Emma Glein, a 27-year-old interaction designer from Norway. I craft digital
                experiences that are intuitive, accessible, and grounded in real user insight.
                Currently completing my degree at NTNU Gjøvik.
              </p>
              <Link to="/projects" className="btn btn--filled">
                See my work
              </Link>
            </div>
            <div className="hero__image" aria-hidden="true">
              <img
                src="https://placehold.co/400x400/EDEBE7/6B6A67?text=Emma"
                alt="Portrait of Emma Glein"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="section">
        <div className="container">
          <div className="selected-work__header">
            <h2>Selected Work</h2>
          </div>
          <div className="selected-work__grid">
            {selectedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="selected-work__all">
            <Link to="/projects" className="text-link">
              View all projects →
            </Link>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="section">
        <div className="container">
          <h2 style={{ marginBottom: '1rem' }}>Tools I Work With</h2>
          <p className="tools__intro">
            A selection of the tools I reach for across research, ideation, and delivery.
          </p>
          <ul className="tools__list" role="list">
            {tools.map((tool) => (
              <li key={tool} className="tools__pill">
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
