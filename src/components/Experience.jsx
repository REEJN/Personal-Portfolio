import React from 'react';
import { useReveal } from '../hooks/useReveal';
import config from '../data/portfolio.config.json';

export default function Experience() {
  const items = Array.isArray(config.experience) ? config.experience : [];
  const [sectionRef, isVisible] = useReveal();

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-header">
        <div>
          <span className="section-eyebrow">/ 02 — Background &amp; Delivery</span>
          <h2 className="section-title">Experience &amp; Education</h2>
        </div>
      </div>

      <div className="experience-list">
        {items.map((exp, index) => (
          <article key={`${exp.role}-${index}`} className="experience-item">
            <div className="experience-aside">
              <span className="experience-period">{exp.period}</span>
              {exp.badge && <span className="experience-badge">{exp.badge}</span>}
            </div>

            <div>
              <h3 className="experience-role">{exp.role}</h3>
              <div className="experience-company">{exp.company}</div>

              {Array.isArray(exp.bullets) && exp.bullets.length > 0 && (
                <ul className="experience-bullets">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}

              {Array.isArray(exp.tags) && exp.tags.length > 0 && (
                <div className="tag-list">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
