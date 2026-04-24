const facts = [
  { title: 'Current Focus', value: 'React, Next.js, Flutter, and full-stack product builds' },
  { title: 'Working Style', value: 'Remote collaboration, pair programming, code reviews' },
  { title: 'Product Areas', value: 'Comparison platforms, Islamic utilities, fitness, support tools' },
];

const resumeUrl = '/resume/Akbar_Khan_Full_Stack_Developer_Resume.pdf';

function About() {
  return (
    <section id="about" className="section">
      <p className="section-kicker">About Me</p>
      <h2 className="section-title">Get to know me</h2>
      <p className="section-copy">
        I am a detail-oriented full-stack developer who enjoys turning ideas into responsive,
        useful applications. I work across frontend, backend, mobile, testing, and deployment to
        ship products that feel clear and reliable for real users.
      </p>

      <div className="about-grid">
        <div>
          <div className="info-list">
            {facts.map((fact) => (
              <article key={fact.title} className="info-card">
                <div>
                  <strong>{fact.title}</strong>
                  <span>{fact.value}</span>
                </div>
              </article>
            ))}
          </div>
          <a
            className="btn btn-primary"
            href={resumeUrl}
            download="Akbar_Khan_Full_Stack_Developer_Resume.pdf"
          >
            Download Resume
          </a>
        </div>

        <div className="code-preview" aria-hidden="true">
          <div className="code-toolbar">
            <div className="dots">
              <span />
              <span />
              <span />
            </div>
            <span>portfolio.tsx</span>
          </div>
          <pre className="code-lines">
{`const developer = {
  role: 'Full-Stack Developer',
  stack: ['React', 'Node.js', 'Rails', 'Flutter'],
  database: ['PostgreSQL', 'SQLite', 'Supabase'],
  values: ['Responsive UI', 'Testing', 'Teamwork'],
};`}
          </pre>
        </div>
      </div>
    </section>
  );
}

export default About;
