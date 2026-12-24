import React, { useState } from 'react';
import {
  FiSend,
  FiLoader,
  FiCheckCircle,
  FiAlertCircle,
  FiMail,
  FiCopy,
} from 'react-icons/fi';
import config from '../data/portfolio.config.json';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }
  return errors;
}

export default function ContactForm({ idPrefix = 'contact', onCancel, showToast }) {
  const { contact } = config;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honey: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const mailtoHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    formData.subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Jenree,\n\n${formData.message.trim()}\n\n— ${formData.name.trim()}${
      formData.email.trim() ? ` (${formData.email.trim()})` : ''
    }`
  )}`;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleCopyDraft = () => {
    const draft = [
      `To: ${contact.email}`,
      `From: ${formData.name.trim()} <${formData.email.trim()}>`,
      `Subject: ${formData.subject.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

    navigator.clipboard?.writeText(draft).then(() => {
      if (showToast) showToast('Message draft copied to clipboard');
    });
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '', honey: '' });
    setErrors({});
    setStatus('idle');
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Silently ignore honeypot bot submissions
    if (formData.honey) {
      setStatus('success');
      return;
    }

    const validationErrors = validateFields(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          _subject: `[Portfolio] ${formData.subject.trim()}`,
          _template: 'table',
          _captcha: 'false',
          _honey: '',
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload?.success === 'false' || payload?.success === false) {
        throw new Error(
          payload?.message ||
            'The mail service could not deliver this message right now.'
        );
      }

      setStatus('success');
      if (showToast) showToast(`Message sent to ${contact.email}`);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err?.message ||
          'Delivery could not be completed automatically right now. Use the email button below so your message is not lost.'
      );
    }
  };

  if (status === 'success') {
    return (
      <div className="form-success-state" role="status" aria-live="polite">
        <span className="form-success-icon" aria-hidden="true">
          <FiCheckCircle />
        </span>
        <h3>Message Delivered</h3>
        <p>
          Thanks for reaching out, {formData.name.trim() || 'friend'}. Your message was
          sent to <strong>{contact.email}</strong>.
        </p>
        <div className="form-actions" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
          <button type="button" className="btn-secondary btn-sm" onClick={handleReset}>
            Send Another Message
          </button>
          {onCancel && (
            <button type="button" className="btn-primary btn-sm" onClick={onCancel}>
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {/* Hidden anti-spam honeypot */}
      <input
        type="text"
        name="_honey"
        value={formData.honey}
        onChange={(e) => handleChange('honey', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="form-honeypot"
        aria-hidden="true"
      />

      <div className="form-row-2">
        <div className="form-group">
          <label className="form-label" htmlFor={`${idPrefix}-name`}>
            Your Name
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            className={`form-input ${errors.name ? 'has-error' : ''}`}
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Alex Rivera"
            disabled={status === 'submitting'}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined}
          />
          {errors.name && (
            <span id={`${idPrefix}-name-err`} className="form-field-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor={`${idPrefix}-email`}>
            Email Address
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            className={`form-input ${errors.email ? 'has-error' : ''}`}
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="alex@company.com"
            disabled={status === 'submitting'}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined}
          />
          {errors.email && (
            <span id={`${idPrefix}-email-err`} className="form-field-error">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor={`${idPrefix}-subject`}>
          Subject
        </label>
        <input
          id={`${idPrefix}-subject`}
          type="text"
          className={`form-input ${errors.subject ? 'has-error' : ''}`}
          value={formData.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          placeholder="Internship Opportunity / Project Collaboration"
          disabled={status === 'submitting'}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? `${idPrefix}-subject-err` : undefined}
        />
        {errors.subject && (
          <span id={`${idPrefix}-subject-err`} className="form-field-error">
            {errors.subject}
          </span>
        )}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor={`${idPrefix}-message`}>
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows="4"
          className={`form-textarea ${errors.message ? 'has-error' : ''}`}
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Share role details, timeline, or project goals..."
          disabled={status === 'submitting'}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${idPrefix}-message-err` : undefined}
        />
        {errors.message && (
          <span id={`${idPrefix}-message-err`} className="form-field-error">
            {errors.message}
          </span>
        )}
      </div>

      {status === 'error' && (
        <div className="form-status-banner" role="alert">
          <div className="form-status-banner-title">
            <FiAlertCircle aria-hidden="true" />
            <span>Could not send automatically</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--fg-muted)' }}>
            {errorMessage}
          </p>
          <div className="form-fallback-actions">
            <a href={mailtoHref} className="btn-secondary btn-sm">
              <FiMail aria-hidden="true" />
              <span>Open Pre-Filled Email</span>
            </a>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={handleCopyDraft}
            >
              <FiCopy aria-hidden="true" />
              <span>Copy Draft</span>
            </button>
          </div>
        </div>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="btn-primary"
          disabled={status === 'submitting'}
          style={{ flex: 1 }}
        >
          {status === 'submitting' ? (
            <>
              <FiLoader className="spin" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <FiSend aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>

        {onCancel && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={status === 'submitting'}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
