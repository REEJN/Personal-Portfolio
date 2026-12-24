import React, { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiDownload, FiMenu, FiX } from 'react-icons/fi';
import resumePdf from '../assets/documents/Jenree_Dandan_Resume.pdf';
import config from '../data/portfolio.config.json';

const NAV_ITEMS = [
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ theme, toggleTheme, showToast }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sectionEls = NAV_ITEMS
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleResumeClick = () => {
    if (showToast) {
      showToast(`Downloading ${config.profile.resumeFileName}`);
    }
  };

  return (
    <header className="site-header">
      <a
        href="#top"
        className="brand-logo"
        aria-label={`${config.profile.name} — Back to top`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <span className="brand-mark" aria-hidden="true" />
        <span>{config.profile.shortName}</span>
      </a>

      <nav
        aria-label="Primary Navigation"
        className={`site-nav ${isMobileMenuOpen ? 'nav-open' : ''}`}
      >
        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="header-actions">
        <a
          href={resumePdf}
          download={config.profile.resumeFileName}
          onClick={handleResumeClick}
          className="header-btn"
          title="Download Resume PDF"
          aria-label="Download Resume PDF"
        >
          <FiDownload aria-hidden="true" />
          <span className="header-resume-text">RESUME</span>
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          className="header-btn header-btn--icon"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <FiMoon aria-hidden="true" /> : <FiSun aria-hidden="true" />}
        </button>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
