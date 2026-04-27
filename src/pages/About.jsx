export default function About() {
  return (
    <main>
      <section className="about-hero">
        <div className="container">
          <h1>About Me</h1>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0, borderTop: "none" }}>
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm Emma Glein, an interaction designer based in Norway,
                currently in my final year of a Bachelor's degree in Interaction
                Design at NTNU Gjøvik. My work sits at the intersection of user
                research, information architecture, and visual design.
              </p>
              <p>
                I'm drawn to the systems behind products: how information is
                structured, how users build mental models, and where those
                models break down. I believe good design is largely invisible:
                it removes friction rather than adding novelty.
              </p>
              <p>
                Before and alongside my studies I've worked on projects ranging
                from enterprise recruitment platforms to internal quality
                systems and mobile community tools. Each one has reinforced my
                conviction that research and iteration, not intuition alone, are
                what separate design that feels right from design that actually
                works.
              </p>

              <div className="about-approach">
                <h3>My approach</h3>
                <p>
                  Every project begins with understanding people: who they are,
                  what they're trying to accomplish, and where existing
                  solutions fail them. I favour research methods that surface
                  real behaviour over stated preference. Interviews, usability
                  testing, and structured observation. From there, I work
                  iteratively: low-fidelity first, testing early, refining based
                  on evidence. I hold universal design principles as a baseline,
                  not a checklist. Accessibility is part of the brief, not an
                  afterthought.
                </p>
              </div>

              <div className="about-education">
                <h3>Education</h3>
                <div className="education-item">
                  <span className="education-item__years">2023 to 2026</span>
                  <span>Interaction Design, NTNU Gjøvik</span>
                </div>
              </div>
            </div>

            <figure className="about-image" aria-label="Portrait of Emma Glein">
              <img
                src="https://placehold.co/680x900/EDEBE7/6B6A67?text=Emma"
                alt="Portrait of Emma Glein"
              />
            </figure>
          </div>
        </div>
      </section>
    </main>
  );
}
