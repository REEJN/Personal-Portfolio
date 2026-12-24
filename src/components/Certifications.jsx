import React from 'react';
import { FaArrowUpRightFromSquare, FaAward, FaCertificate, FaLinkedin } from 'react-icons/fa6';
import { CERTIFICATIONS, LINKEDIN_CERTIFICATIONS_URL } from '../data/certifications';

const ACCENT_CYCLE = [
  'badge-tone-cyan',
  'badge-tone-emerald',
  'badge-tone-violet',
  'badge-tone-amber',
];

function buildMarqueeRow(items, shift = 0) {
  const shifted = items.map((_, i) => items[(i + shift) % items.length]);
  const minItems = Math.max(shifted.length, 6);
  const base = [];
  for (let i = 0; i < minItems; i += 1) {
    base.push(shifted[i % shifted.length]);
  }
  return [...base, ...base];
}

export default function Certifications() {
  const sourceItems = CERTIFICATIONS.map((item, idx) => ({
    ...item,
    accent: item.accent || ACCENT_CYCLE[idx % ACCENT_CYCLE.length],
    credentialUrl: item.credentialUrl || LINKEDIN_CERTIFICATIONS_URL,
  }));

  const rows = [
    { id: 'row-1', direction: 'left', items: buildMarqueeRow(sourceItems, 0) },
    { id: 'row-2', direction: 'right', items: buildMarqueeRow(sourceItems, 1) },
    { id: 'row-3', direction: 'left', items: buildMarqueeRow(sourceItems, 2) },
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
                    title={`${item.title} (${item.issuer}) — Verify credential`}
                  >
                    <div className="badge-wall-left">
                      <div className="badge-wall-emblem-wrap">
                        <img
                          src={item.badgeImage}
                          alt={`${item.title} emblem`}
                          className="badge-wall-emblem"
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
                          {item.issuer}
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
