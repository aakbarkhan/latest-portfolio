import { skills } from '../data/skills';

function Skills() {
  return (
    <section id="skills" className="section">
      <p className="section-kicker">Skills</p>
      <h2 className="section-title">Technologies I work with</h2>
      <p className="section-copy">
        A practical stack for delivering polished interfaces, resilient services, and scalable data
        systems.
      </p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <article key={skill.name} className="skill-card">
            <span className="skill-icon">{skill.short}</span>
            <strong className="skill-name">{skill.name}</strong>
            <p className="skill-meta">
              {skill.level} - {skill.category}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
