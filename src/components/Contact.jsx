import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  FiCopy,
  FiCheck,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiX,
} from 'react-icons/fi';
import ContactForm from './ContactForm';
import { useReveal } from '../hooks/useReveal';
import config from '../data/portfolio.config.json';

export default function Contact({ isModalOpen, onCloseModal, showToast }) {
  const { profile, contact } = config;
  const [copied, setCopied] = useState(false);
  const [sectionRef, isVisible] = useReveal();

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCloseModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, onCloseModal]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(contact.email).then(() => {
      setCopied(true);
      if (showToast) showToast('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-header">
        <div>
          <span className="section-eyebrow">/ 04 — Connect</span>
          <h2 className="section-title">Get In Touch</h2>
        </div>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <p className="contact-note">{contact.availabilityNote}</p>

          {contact.responseSla && (
            <span className="contact-sla">
              <span className="availability-indicator" aria-hidden="true" />
              <span>{contact.responseSla}</span>
            </span>
          )}

          <div className="email-copy-box">
            <span className="email-text">{contact.email}</span>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={handleCopyEmail}
            >
              {copied ? (
                <>
                  <FiCheck aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <FiCopy aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="social-links-grid">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <span className="social-card-left">
                <FiGithub aria-hidden="true" />
                <span>GitHub</span>
              </span>
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <span className="social-card-left">
                <FiLinkedin aria-hidden="true" />
                <span>LinkedIn</span>
              </span>
              <FiArrowUpRight aria-hidden="true" />
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="social-card social-card--wide"
            >
              <span className="social-card-left">
                <FiMail aria-hidden="true" />
                <span>Direct Email ({contact.email})</span>
              </span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="message-card">
          <div className="message-card-header">
            <h3 className="message-card-title">Quick Message</h3>
            <p className="message-card-desc">
              Send a message straight to my inbox — no email client required.
            </p>
          </div>
          <ContactForm idPrefix="inline-contact" showToast={showToast} />
        </div>
      </div>

      {isModalOpen &&
        createPortal(
          <div
            className="modal-overlay"
            onClick={onCloseModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-message-modal-title"
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <span className="section-eyebrow" style={{ marginBottom: '0.25rem' }}>
                    Direct Message
                  </span>
                  <h3 id="quick-message-modal-title" style={{ fontSize: '1.4rem' }}>
                    Send a Message
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={onCloseModal}
                  aria-label="Close message dialog"
                >
                  <FiX aria-hidden="true" />
                </button>
              </div>

              <ContactForm
                idPrefix="modal-contact"
                onCancel={onCloseModal}
                showToast={showToast}
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
