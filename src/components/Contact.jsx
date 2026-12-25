import React, { useState } from 'react';

const RECIPIENT_EMAIL = 'Dandan.jenreet@gmail.com';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export default function Contact({ isModalOpen, onOpenContact, onCloseModal, showToast }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(RECIPIENT_EMAIL);
    showToast('Email copied to clipboard!');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `From: ${formData.name} (${formData.email})\n\n${formData.message}`
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitError('Contact form is not configured yet. Please use your email app below.');
      return;
    }

    setSending(true);
    setSubmitError(null);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          replyto: formData.email.trim(),
          subject: `[Portfolio] ${formData.subject.trim()}`,
          message: formData.message.trim(),
          from_name: 'REEJN Portfolio Contact',
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || 'Could not deliver message right now.');
      }

      setSubmitted(true);
      showToast('Message sent successfully!');
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setSubmitted(false);
        onCloseModal();
      }, 1800);
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to send automatically. You can open your email app below.'
      );
    } finally {
      setSending(false);
    }
  };

  const handleClose = () => {
    if (sending) return;
    setSubmitError(null);
    setSubmitted(false);
    onCloseModal();
  };

  return (
    <section id="contact" className="section" style={{ borderBottom: 'none' }}>
      <div className="section-header">
        <div>
          <span className="section-number">/ 05 — CONNECT</span>
          <h2 className="section-title">Get In Touch</h2>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
            Have a project in mind, a question, or an opportunity to collaborate?
            Feel free to send an email or drop a message below.
          </p>

          <div className="email-copy-box">
            <span className="email-text">{RECIPIENT_EMAIL}</span>
            <button type="button" className="copy-btn" onClick={handleCopyEmail}>
              COPY EMAIL
            </button>
          </div>

          <div className="social-links-grid">
            <a href="https://github.com/REEJN" target="_blank" rel="noreferrer" className="social-card">
              <span>GITHUB (@REEJN)</span>
              <span style={{ marginLeft: 'auto' }}>&#8599;</span>
            </a>
            <a href="https://linkedin.com/in/dandan-jenree-9a796a417" target="_blank" rel="noreferrer" className="social-card">
              <span>LINKEDIN</span>
              <span style={{ marginLeft: 'auto' }}>&#8599;</span>
            </a>
            <a href={`mailto:${RECIPIENT_EMAIL}`} className="social-card" style={{ gridColumn: 'span 2' }}>
              <span>DIRECT MAIL ({RECIPIENT_EMAIL})</span>
              <span style={{ marginLeft: 'auto' }}>&#8599;</span>
            </a>
          </div>
        </div>

        <div style={{ border: '1px solid var(--fg)', padding: '2rem', backgroundColor: 'var(--surface)' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
            QUICK MESSAGE
          </h3>
          <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Send a direct message right from your browser.
          </p>
          <button
            type="button"
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={onOpenContact}
          >
            OPEN MESSAGE FORM &crarr;
          </button>
        </div>
      </div>

      {/* CONTACT FORM MODAL */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="section-number">DIRECT MESSAGE</span>
                <h3 style={{ fontSize: '1.5rem' }}>Send a Message</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={handleClose}
                aria-label="Close message modal"
              >
                &times;
              </button>
            </div>

            {submitted ? (
              <div style={{ padding: '2rem 0', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
                <h4>[ MESSAGE SENT ]</h4>
                <p style={{ marginTop: '0.5rem' }}>
                  Thank you! Your message has been delivered to {RECIPIENT_EMAIL}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {submitError && (
                  <div className="contact-error-box" role="alert">
                    <span>{submitError}</span>
                    <a href={buildMailtoHref()} className="link-btn" style={{ fontSize: '0.78rem' }}>
                      OPEN EMAIL APP &#8599;
                    </a>
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    disabled={sending}
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    disabled={sending}
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@example.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    required
                    disabled={sending}
                    className="form-input"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project Inquiry"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows="4"
                    required
                    disabled={sending}
                    className="form-textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here..."
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary"
                    style={{ flex: 1, justifyContent: 'center', opacity: sending ? 0.7 : 1 }}
                  >
                    {sending ? 'SENDING...' : 'SUBMIT MESSAGE \u21B5'}
                  </button>
                  <button type="button" className="btn-secondary" onClick={handleClose} disabled={sending}>
                    CANCEL
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
