import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';

export default function Projects() {
  return (
    <main>
      <section className="projects-hero">
        <div className="container">
          <h1>Projects</h1>
          <p className="projects-hero__sub">
            A selection of work across research, systems design, and interaction design.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}
