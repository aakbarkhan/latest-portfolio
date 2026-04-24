const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/aakbarkhan' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akuu-khan/' },
  { label: 'Medium', href: 'https://medium.com/@aakuukhan' },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <strong>Akbar Khan</strong>
          <p>Full-stack developer crafting responsive web and mobile products.</p>
        </div>

        <div className="footer-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-social">
          {socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <div className="footer-bottom">Copyright {year} Akbar Khan. All rights reserved.</div>
    </footer>
  );
}

export default Footer;
