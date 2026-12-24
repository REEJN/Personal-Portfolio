import React from 'react';
import { FaArrowUpRightFromSquare, FaAward, FaCertificate, FaLinkedin } from 'react-icons/fa6';
import {
  CERTIFICATIONS,
  LINKEDIN_CERTIFICATIONS_URL,
  defaultBadgeEmblem,
} from '../data/certifications';

// Clean default badge/certificate tiles linking directly to LinkedIn Credentials
// until custom entries are added in `src/data/certifications.js`.
const LINKEDIN_DEFAULT_BADGES = [
  {
    id: 'li-certs',
    type: 'Certificate',
    title: 'LINKEDIN CERTIFICATIONS',
    issuer: 'LINKEDIN',
    issueDate: '2026',
    accent: 'badge-tone-cobalt',
    credentialUrl: LINKEDIN_CERTIFICATIONS_URL,
    badgeImage: defaultBadgeEmblem,
  },
  {
    id: 'li-embedded',
    type: 'Badge',
    title: 'EMBEDDED SYSTEMS · CLIENT CERTIFIED',
    issuer: 'HARDWARE',
    issueDate: '2025',
    accent: 'badge-tone-cyan',
    credentialUrl: LINKEDIN_CERTIFICATIONS_URL,
    badgeImage: defaultBadgeEmblem,
  },
  {
    id: 'li-fullstack',
    type: 'Badge',
    title: 'FULL-STACK WEB DEVELOPMENT',
    issuer: 'LINKEDIN',
    issueDate: '2026',
    accent: 'badge-tone-emerald',
    credentialUrl: LINKEDIN_CERTIFICATIONS_URL,
    badgeImage: defaultBadgeEmblem,
  },
  {
    id: 'li-react',
    type: 'Badge',
    title: 'REACT & MODERN FRONTEND',
    issuer: 'LINKEDIN',
    issueDate: '2026',
    accent: 'badge-tone-violet',
    credentialUrl: LINKEDIN_CERTIFICATIONS_URL,
    badgeImage: defaultBadgeEmblem,
  },
  {
    id: 'li-backend',
    type: 'Badge',
    title: 'NODE.JS & API ARCHITECTURE',
    issuer: 'LINKEDIN',
    issueDate: '2026',
    accent: 'badge-tone-amber',
    credentialUrl: LINKEDIN_CERTIFICATIONS_URL,
    badgeImage: defaultBadgeEmblem,
  },
  {
    id: 'li-ai',
    type: 'Certificate',
    title: 'AI & APPLIED ENGINEERING',
    issuer: 'LINKEDIN',
    issueDate: '2026',
    accent: 'badge-tone-magenta',
    credentialUrl: LINKEDIN_CERTIFICATIONS_URL,
    badgeImage: defaultBadgeEmblem,
  },
];

const ACCENT_CYCLE = [
  'badge-tone-cyan',
  'badge-tone-emerald',
  'badge-tone-magenta',
  'badge-tone-violet',
  'badge-tone-amber',
  'badge-tone-cobalt',
];

function buildMarqueeRow(items, shift = 0) {
  const shifted = items.map((_, i) => items[(i + shift) % items.length]);
  // Ensure each half is wide enough for seamless looping
  const minItems = Math.max(shifted.length, 6);
  const base = [];
  for (let i = 0; i < minItems; i += 1) {
    base.push(shifted[i % shifted.length]);
  }
  return [...base, ...base];
}

export default function Certifications() {
  const sourceItems =
    CERTIFICATIONS.length > 0
      ? CERTIFICATIONS.map((item, idx) => ({
          ...item,
          accent: item.accent || ACCENT_CYCLE[idx % ACCENT_CYCLE.length],
          badgeImage: item.badgeImage || defaultBadgeEmblem,
          credentialUrl: item.credentialUrl || LINKEDIN_CERTIFICATIONS_URL,
        }))
      : LINKEDIN_DEFAULT_BADGES;

  const rows = [
    { id: 'row-1', direction: 'left', items: buildMarqueeRow(sourceItems, 0) },
    { id: 'row-2', direction: 'right', items: buildMarqueeRow(sourceItems, 2) },
    { id: 'row-3', direction: 'left', items: buildMarqueeRow(sourceItems, 4) },
  ];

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
          style={{ padding: '0.5rem 0.95rem', fontSize: '0.78rem' }}
        >
          <FaLinkedin aria-hidden="true" />
          <span>LINKEDIN CREDENTIALS &#8599;</span>
        </a>
      </div>

      {/* 3-ROW SLOW STAGGERED BADGE / CERTIFICATE MARQUEE */}
      <div className="badge-marquee-wall" aria-label="Certifications and badges showcase">
        {rows.map((row) => (
          <div key={row.id} className="badge-marquee-row">
            <div
              className={`badge-marquee-track ${
                row.direction === 'right' ? 'is-reverse' : 'is-forward'
              }`}
            >
              {row.items.map((item, idx) => {
                const isBadge = (item.type || '').toLowerCase() === 'badge';
                return (
                  <a
                    key={`${row.id}-${item.id}-${idx}`}
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`badge-wall-card ${item.accent}`}
                    title={`${item.title} — View on LinkedIn`}
                  >
                    <div className="badge-wall-left">
                      <div className="badge-wall-emblem-wrap">
                        <img
                          src={item.badgeImage}
                          alt=""
                          className="badge-wall-emblem"
                          loading="lazy"
                        />
                      </div>
                      <span className="badge-wall-seal-text">
                        {isBadge ? (
                          <FaAward aria-hidden="true" />
                        ) : (
                          <FaCertificate aria-hidden="true" />
                        )}
                        <span>{isBadge ? 'Badge' : 'Certified'}</span>
                      </span>
                    </div>

                    <div className="badge-wall-right">
                      <span className="badge-wall-title">{item.title}</span>
                      <div className="badge-wall-meta">
                        <span>
                          {item.issuer || 'LinkedIn'}
                          {item.issueDate ? ` · ${item.issueDate}` : ''}
                        </span>
                        <FaArrowUpRightFromSquare
                          aria-hidden="true"
                          style={{ fontSize: '0.68rem', opacity: 0.8 }}
                        />
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
