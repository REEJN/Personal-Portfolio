import React from 'react';
import { FaArrowUpRightFromSquare, FaAward, FaCertificate, FaLinkedin } from 'react-icons/fa6';
import {
  CERTIFICATIONS,
  LINKEDIN_CERTIFICATIONS_URL,
  defaultBadgeEmblem,
} from '../data/certifications';

export default function Certifications() {
  const hasItems = CERTIFICATIONS.length > 0;

  return (
    <section id="certifications" className="section">
      <div className="section-header">
        <div>
          <span className="section-number">/ 03 — CREDENTIALS &amp; BADGES</span>
          <h2 className="section-title">Certifications &amp; Badges</h2>
        </div>

        <a
          href={LINKEDIN_CERTIFICATIONS_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ padding: '0.55rem 1rem', fontSize: '0.8rem' }}
        >
          <FaLinkedin aria-hidden="true" />
          <span>LINKEDIN CREDENTIALS &#8599;</span>
        </a>
      </div>

      {/* LINKEDIN CREDENTIALS PORTAL BANNER */}
      <div className="cert-linkedin-banner">
        <div className="cert-emblem-box">
          <img
            src={defaultBadgeEmblem}
            alt="Verified Certification Emblem"
            className="cert-emblem-img"
          />
        </div>

        <div className="cert-banner-content">
          <div className="cert-banner-kicker">
            <FaLinkedin aria-hidden="true" />
            <span>LINKEDIN LICENSES &amp; CERTIFICATIONS</span>
          </div>
          <h3 className="cert-banner-title">
            Verified Credentials, Licenses &amp; Digital Badges
          </h3>
          <p className="cert-banner-desc">
            View my full up-to-date licenses, coursework certifications, and earned skill badges
            directly on LinkedIn.
          </p>
        </div>

        <div className="cert-banner-actions">
          <a
            href={LINKEDIN_CERTIFICATIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <span>VIEW ON LINKEDIN</span>
            <FaArrowUpRightFromSquare aria-hidden="true" style={{ fontSize: '0.75rem' }} />
          </a>
        </div>
      </div>

      {/* MANUAL CERTIFICATIONS & BADGES GRID */}
      {hasItems && (
        <div className="cert-grid">
          {CERTIFICATIONS.map((item) => (
            <article key={item.id} className="cert-card">
              <div className="cert-card-top">
                <div className="cert-card-thumb-wrap">
                  <img
                    src={item.badgeImage || defaultBadgeEmblem}
                    alt={`${item.title} badge`}
                    className="cert-card-thumb"
                    loading="lazy"
                  />
                </div>
                <span className="tag-badge cert-type-pill">
                  {item.type === 'Badge' ? (
                    <FaAward aria-hidden="true" />
                  ) : (
                    <FaCertificate aria-hidden="true" />
                  )}
                  <span>{(item.type || 'Certification').toUpperCase()}</span>
                </span>
              </div>

              <div className="cert-card-body">
                <h3 className="cert-card-title">{item.title}</h3>
                <div className="cert-card-issuer">
                  {item.issuer}
                  {item.issueDate ? ` · ${item.issueDate}` : ''}
                </div>
                {item.credentialId && (
                  <div className="cert-card-id">ID: {item.credentialId}</div>
                )}

                {Array.isArray(item.skills) && item.skills.length > 0 && (
                  <div className="project-tags" style={{ marginTop: '0.85rem', marginBottom: 0 }}>
                    {item.skills.slice(0, 4).map((skill) => (
                      <span key={skill} className="tag-badge">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="cert-card-footer">
                <a
                  href={item.credentialUrl || LINKEDIN_CERTIFICATIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="link-btn"
                >
                  VERIFY CREDENTIAL &#8599;
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
