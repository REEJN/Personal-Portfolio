import React from 'react';
import {
  FiCpu,
  FiCode,
  FiBox,
  FiGithub,
  FiAward,
  FiShield,
  FiCloud,
  FiArrowUpRight,
} from 'react-icons/fi';
import { FaGraduationCap, FaBrain } from 'react-icons/fa6';
import config from '../data/portfolio.config.json';

const ICON_MAP = {
  graduation: FaGraduationCap,
  cpu: FiCpu,
  brain: FaBrain,
  code: FiCode,
  cube: FiBox,
  github: FiGithub,
  award: FiAward,
  shield: FiShield,
  cloud: FiCloud,
};

function CredentialChip({ item, isDuplicate }) {
  const IconComponent = ICON_MAP[item.icon] || FiAward;

  const content = (
    <>
      <span className="credential-icon-slot" aria-hidden="true">
        {item.image ? (
          <img src={item.image} alt="" className="credential-logo-img" />
        ) : (
          <IconComponent />
        )}
      </span>
      <span className="credential-text">
        <span className="credential-title">{item.title}</span>
        <span className="credential-meta">
          {item.issuer} · {item.year}
        </span>
      </span>
      {item.verifyUrl && (
        <FiArrowUpRight className="credential-ext-icon" aria-hidden="true" />
      )}
    </>
  );

  if (item.verifyUrl) {
    return (
      <a
        href={item.verifyUrl}
        target="_blank"
        rel="noreferrer"
        className="credential-chip"
        tabIndex={isDuplicate ? -1 : undefined}
      >
        {content}
      </a>
    );
  }

  return <div className="credential-chip">{content}</div>;
}

export default function CredentialsCarousel() {
  const items = Array.isArray(config.credentials) ? config.credentials : [];
  if (items.length === 0) return null;

  return (
    <section
      className="credentials-band"
      aria-label="Badges, credentials, and engineering highlights"
    >
      <span className="credentials-label">CREDENTIALS</span>

      <div className="credentials-viewport">
        <div className="credentials-track">
          <div className="credentials-group">
            {items.map((item) => (
              <CredentialChip key={item.id} item={item} isDuplicate={false} />
            ))}
          </div>
          <div className="credentials-group" aria-hidden="true">
            {items.map((item) => (
              <CredentialChip key={`${item.id}-dup`} item={item} isDuplicate />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
