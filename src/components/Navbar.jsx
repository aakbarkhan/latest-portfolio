import { useState } from 'react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const resumeUrl = '/resume/Akbar_Khan_Full_Stack_Developer_Resume.pdf';

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">AK</span>
          <span className="brand-text">Akbar Khan</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {open ? 'X' : '='}
        </button>

        <div className={`nav-group ${open ? 'open' : ''}`}>
          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item.href} className="nav-link" href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button type="button" className="theme-chip" aria-label="Theme style">
              C
            </button>
            <a
              className="resume-btn"
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Resume
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
