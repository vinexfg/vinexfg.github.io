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
    <section id="contact" aria-labelledby="contact-title">
      <div className="contact-wrap">
        <span className="grain" aria-hidden="true" />
        <div className="contact-info">
          <h2 className="sec-title" id="contact-title">Vamos conversar?</h2>
          <p>Estou aberto a estágio, vaga júnior, freelas e colaborações. Remoto ou presencial em Natal/RN.</p>
          <div className="contact-links">
            <a className="btn btn-primary" href={contactMailto}>
              <svg className="btn-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="m3.6 6.6 8.4 6 8.4-6" />
              </svg>
              Enviar e-mail
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-outline" href="https://www.linkedin.com/in/vinicius-almeida-63bb42213/" target="_blank" rel="noopener">
              <svg className="btn-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 10.5v6.5M8 7.4v.1M12 17v-3.6a2.2 2.2 0 0 1 4.4 0V17" />
              </svg>
              LinkedIn
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>
          <p className="contact-address">{contactEmail}</p>
        </div>
        <form className="contact-form" onSubmit={openEmail}>
          <div className="contact-field">
            <label htmlFor="contact-name">Nome</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-email">E-mail</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="contact-field">
            <label htmlFor="contact-message">Mensagem</label>
            <textarea id="contact-message" name="message" required />
          </div>
          <button type="submit" className="btn btn-outline">Abrir no aplicativo de e-mail</button>
        </form>
      </div>
    </section>
  );
}
