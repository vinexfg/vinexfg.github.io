const contactEmail = 'viniciusalmeida20v@gmail.com';
const contactMailto = `mailto:${contactEmail}`;

function openEmail(event) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Contato pelo portfólio');
  const body = encodeURIComponent(
    `Nome: ${fields.get('name')}\nE-mail: ${fields.get('email')}\n\n${fields.get('message')}`
  );
  window.location.href = `${contactMailto}?subject=${subject}&body=${body}`;
}

export function Contact() {
  return (
    <section id="contact">
        <p className="sec-label">Vamos conversar</p>
        <h2 className="sec-title">Contato</h2>
        <div className="contact-wrap">
          <div className="contact-info">
            <p>Estou aberto a novas oportunidades, freelas e colaborações. Me manda uma mensagem!</p>
            <div className="contact-links">
              <a className="contact-link" href="https://github.com/vinexfg" target="_blank" rel="noopener">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                github.com/vinexfg
                <span>GitHub</span>
              </a>
              <a className="contact-link" href={contactMailto}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                {contactEmail}
                <span>Email</span>
              </a>
              <a className="contact-link" href="https://www.linkedin.com/in/vinicius-almeida-63bb42213/" target="_blank" rel="noopener">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                linkedin.com/in/vinicius-almeida
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={openEmail}>
            <input name="name" type="text" placeholder="Seu nome" aria-label="Seu nome" required />
            <input name="email" type="email" placeholder="Seu e-mail" aria-label="Seu e-mail" required />
            <textarea name="message" placeholder="Sua mensagem..." aria-label="Sua mensagem" required />
            <button type="submit" className="btn btn-primary">Abrir no aplicativo de e-mail</button>
          </form>
        </div>
      </section>
  );
}
