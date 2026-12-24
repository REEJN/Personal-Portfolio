import React from 'react';
import { FiArrowDownRight, FiDownload, FiMapPin, FiMail } from 'react-icons/fi';
import meHeroImg from '../assets/me/MeHERO.png';
import resumePdf from '../assets/documents/Jenree_Dandan_Resume.pdf';
import config from '../data/portfolio.config.json';

export default function Hero({ onOpenContact, showToast }) {
  const { profile } = config;

  const handleResumeDownload = () => {
    if (showToast) {
      showToast(`Downloading ${profile.resumeFileName}`);
    }
  };

  return (
    <section id="top" className="hero-section" aria-label="Introduction">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow hero-stagger hero-stagger-1">
            {profile.eyebrow}
          </span>

          <div className="hero-heading hero-stagger hero-stagger-2">
            <h1 className="hero-title">{profile.headline}</h1>
            <p className="hero-role">{profile.role}</p>
          </div>

          <p className="hero-bio hero-stagger hero-stagger-3">{profile.bio}</p>

          <div className="hero-actions hero-stagger hero-stagger-4">
            <a href="#projects" className="btn-primary">
              <span>Explore Featured Work</span>
              <FiArrowDownRight aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenContact}
              className="btn-secondary"
            >
              <FiMail aria-hidden="true" />
              <span>Get in Touch</span>
            </button>

            <a
              href={resumePdf}
              download={profile.resumeFileName}
              onClick={handleResumeDownload}
              className="btn-secondary"
            >
              <FiDownload aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
          </div>

          {Array.isArray(profile.heroMetrics) && profile.heroMetrics.length > 0 && (
            <div className="hero-metrics hero-stagger hero-stagger-4">
              {profile.heroMetrics.map((metric) => (
                <div key={metric.label} className="hero-metric-item">
                  <span className="hero-metric-value">{metric.value}</span>
                  <span className="hero-metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="hero-portrait-card hero-stagger hero-stagger-2" aria-label="Profile card">
          <div className="hero-portrait-media">
            <img
              src={meHeroImg}
              alt={`${profile.name} — ${profile.role}`}
              className="hero-portrait-img"
            />
          </div>
          <div className="hero-portrait-meta">
            <div className="hero-portrait-availability">
              <span className="availability-indicator" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>
            <div className="hero-portrait-row">
              <span className="hero-portrait-location">
                <FiMapPin aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hero-portrait-handle"
              >
                {profile.handle}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
