function Contact() {
  return (
    <section id="contact" className="section">
      <p className="section-kicker">Contact</p>
      <h2 className="section-title">Let's connect</h2>
      <p className="section-copy">
        I am open to full-stack, frontend, and mobile development roles, consulting work, and
        product-focused collaborations.
      </p>

      <div className="contact-grid">
        <article className="contact-info">
          <h3>Reach me directly</h3>
          <ul className="contact-list">
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:tigercalvinplay170@gmail.com">tigercalvinplay170@gmail.com</a>
            </li>
            <li>
              <strong>GitHub:</strong>{' '}
              <a href="https://github.com/aakbarkhan" target="_blank" rel="noreferrer">
                github.com/aakbarkhan
              </a>
            </li>
            <li>
              <strong>LinkedIn:</strong>{' '}
              <a href="https://www.linkedin.com/in/akuu-khan/" target="_blank" rel="noreferrer">
                linkedin.com/in/akuu-khan
              </a>
            </li>
            <li>
              <strong>Availability:</strong> Open to remote full-stack and mobile projects
            </li>
          </ul>
        </article>

        <form className="contact-form">
          <input type="text" name="name" placeholder="Your name" />
          <input type="email" name="email" placeholder="Your email" />
          <textarea name="message" placeholder="Your message" />
          <button type="button" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
