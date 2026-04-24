import yourPhoto from '../assets/akukhan.png';
const socialItems = [
  { label: 'GitHub', symbol: 'GH', href: 'https://github.com/aakbarkhan' },
  { label: 'LinkedIn', symbol: 'IN', href: 'https://www.linkedin.com/in/akuu-khan/' },
  { label: 'Twitter', symbol: 'TW', href: 'https://twitter.com/aaku_mdakbar' },
  { label: 'Mail', symbol: 'EM', href: 'mailto:tigercalvinplay170@gmail.com' },
];

function Hero() {
  return (
    <section id="home" className="section hero-section">
      <div>
        <p className="section-kicker">Full Stack Developer</p>
        <h1 className="hero-headline">
          Hi, I am <strong>Akbar</strong>
          <br />
          I build responsive web and mobile applications
        </h1>
        <p className="hero-text">
          Full-stack developer focused on user-friendly products with React, Node.js, Ruby on
          Rails, PostgreSQL, Flutter, and practical deployment workflows.
        </p>

        <div className="hero-buttons">
          <a className="btn btn-primary" href="#projects">
            View My Work
          </a>
          <a className="btn btn-outline" href="#contact">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          {socialItems.map((social) => (
            <a
              key={social.label}
              className="social-link"
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
            >
              {social.symbol}
            </a>
          ))}
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="avatar-shell">
          <img src={yourPhoto} alt="" className="profile-photo" />
        </div>
        <span className="floating-chip chip-a">React + Node</span>
        <span className="floating-chip chip-b">Flutter Apps</span>
        <span className="floating-chip chip-c">Rails + PostgreSQL</span>
      </div>
    </section>
  );
}

export default Hero;
