const timeline = [
  {
    title: 'Full-Stack Developer',
    company: 'Highlighted Personal Projects',
    date: 'Sep 2021 - Dec 2025',
    notes: [
      'Built responsive web applications with React, Next.js, Tailwind CSS, Node.js, Rails, PostgreSQL, and Supabase.',
      'Developed mobile apps with Flutter, Dart, local persistence, notifications, device sensors, and Play Store testing workflows.',
      'Used testing, reusable components, performance optimization, and deployment tools to ship practical user-focused products.',
    ],
  },
  {
    title: 'Mentor (Volunteer)',
    company: 'Microverse',
    date: 'Sep 2021 - Jul 2022',
    notes: [
      'Mentored junior web developers through code reviews, project feedback, and technical guidance.',
      'Suggested improvements for code organization, quality, performance, and maintainability.',
      'Supported a collaborative remote learning environment built around pair programming and teamwork.',
    ],
  },
  {
    title: 'Full Stack Web Development Program',
    company: 'Microverse',
    date: 'Sep 2021 - Jul 2022',
    notes: [
      'Completed a full-time remote program focused on algorithms, data structures, Ruby, Rails, JavaScript, React, and Redux.',
      'Built and deployed full-stack projects while practicing GitHub flow, daily stand-ups, and international remote collaboration.',
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="section">
      <p className="section-kicker">Experience</p>
      <h2 className="section-title">Experience & Education</h2>
      <p className="section-copy">
        Project work, mentoring, and full-stack training shaped around remote collaboration and
        practical product delivery.
      </p>

      <div className="timeline">
        {timeline.map((item) => (
          <article key={item.title} className="timeline-item">
            <div className="timeline-head">
              <div>
                <h3>{item.title}</h3>
                <p>{item.company}</p>
              </div>
              <p>{item.date}</p>
            </div>
            <ul className="timeline-notes">
              {item.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
