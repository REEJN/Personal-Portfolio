import React, { useState } from 'react';
import {
  FiChevronDown,
  FiChevronUp,
  FiArrowUpRight,
  FiCopy,
  FiCheck,
  FiGithub,
  FiBookOpen,
} from 'react-icons/fi';
import DifficultyMeter from './DifficultyMeter';
import { useReveal } from '../hooks/useReveal';
import config from '../data/portfolio.config.json';

export default function Projects({ showToast }) {
  const projects = Array.isArray(config.featuredProjects) ? config.featuredProjects : [];
  const [expandedIds, setExpandedIds] = useState(() => new Set());
  const [copiedId, setCopiedId] = useState(null);
  const [sectionRef, isVisible] = useReveal();

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleCopyClone = (e, project) => {
    e.stopPropagation();
    const githubUrl = project.links?.github;
    if (!githubUrl) return;
    const cmd = `git clone ${githubUrl}.git`;
    navigator.clipboard?.writeText(cmd).then(() => {
      setCopiedId(project.id);
      if (showToast) showToast('Clone command copied to clipboard');
      setTimeout(() => setCopiedId((curr) => (curr === project.id ? null : curr)), 2000);
    });
  };

  const handleLinkClick = (e) => {
    e.stopPropagation();
  };

  const layoutClass =
    projects.length === 1 ? 'projects-showcase--single' : 'projects-showcase--grid';

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-header">
        <div>
          <span className="section-eyebrow">/ 01 — Selected Engineering Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Curated systems built with confidence. Click a project card to expand the
            engineering breakdown, architecture decisions, and validation metrics.
          </p>
        </div>

        <a
          href={`${config.profile.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-link"
        >
          <FiGithub aria-hidden="true" />
          <span>Browse All Repositories</span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <div className={layoutClass}>
        {projects.map((project) => {
          const isExpanded = expandedIds.has(project.id);
          const panelId = `project-panel-${project.id}`;
          const previewTags = Array.isArray(project.techStack)
            ? project.techStack.slice(0, 5)
            : [];
          const extraCount =
            Array.isArray(project.techStack) && project.techStack.length > 5
              ? project.techStack.length - 5
              : 0;

          return (
            <article
              key={project.id}
              className={`project-showcase-card ${isExpanded ? 'is-expanded' : ''}`}
            >
              <button
                type="button"
                className="project-card-trigger"
                onClick={() => toggleExpand(project.id)}
                aria-expanded={isExpanded}
                aria-controls={panelId}
              >
                <div className="project-card-header-layout">
                  <div className="project-media">
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      className="project-media-img"
                      loading="eager"
                    />
                    {project.status && (
                      <span className="project-status-badge">{project.status}</span>
                    )}
                  </div>

                  <div className="project-overview">
                    <div className="project-overview-top">
                      <div className="project-meta-row">
                        <span className="project-category">{project.category}</span>
                        <span className="project-year">{project.year}</span>
                      </div>

                      <h3 className="project-title">{project.title}</h3>

                      {project.difficulty && (
                        <DifficultyMeter
                          level={project.difficulty.level}
                          max={project.difficulty.max || 3}
                          label={project.difficulty.label}
                        />
                      )}

                      <p className="project-tagline">{project.tagline}</p>

                      {previewTags.length > 0 && (
                        <div className="tag-list">
                          {previewTags.map((tag) => (
                            <span key={tag} className="tag-chip">
                              {tag}
                            </span>
                          ))}
                          {extraCount > 0 && (
                            <span className="tag-chip">+{extraCount}</span>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="project-overview-footer">
                      <span className="project-role">{project.role}</span>
                      <span className="project-expand-cue">
                        <span>{isExpanded ? 'Collapse Details' : 'Expand Case Study'}</span>
                        {isExpanded ? (
                          <FiChevronUp aria-hidden="true" />
                        ) : (
                          <FiChevronDown aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              <div
                id={panelId}
                className={`project-expandable ${isExpanded ? 'is-expanded' : ''}`}
                aria-hidden={!isExpanded}
              >
                <div className="project-expandable-inner">
                  <div className="project-detail-body">
                    {project.summary && (
                      <p className="project-detail-summary">{project.summary}</p>
                    )}

                    {Array.isArray(project.metrics) && project.metrics.length > 0 && (
                      <div className="project-metrics-strip">
                        {project.metrics.map((metric) => (
                          <div key={metric.label} className="project-metric-box">
                            <span className="project-metric-value">{metric.value}</span>
                            <span className="project-metric-label">{metric.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {(project.challenge || project.solution) && (
                      <div className="project-narrative-grid">
                        {project.challenge && (
                          <div className="narrative-card">
                            <h4 className="detail-subheading">Engineering Challenge</h4>
                            <p>{project.challenge}</p>
                          </div>
                        )}
                        {project.solution && (
                          <div className="narrative-card">
                            <h4 className="detail-subheading">Architecture &amp; Approach</h4>
                            <p>{project.solution}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                      <div>
                        <h4 className="detail-subheading">Key Technical Highlights</h4>
                        <ul className="highlights-list">
                          {project.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {Array.isArray(project.techStack) && project.techStack.length > 0 && (
                      <div>
                        <h4 className="detail-subheading">Complete Stack</h4>
                        <div className="tag-list">
                          {project.techStack.map((tech) => (
                            <span key={tech} className="tag-chip tag-chip--accent">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="project-detail-actions">
                      {project.links?.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          onClick={handleLinkClick}
                          tabIndex={isExpanded ? undefined : -1}
                          className="btn-primary btn-sm"
                        >
                          <FiGithub aria-hidden="true" />
                          <span>View Source on GitHub</span>
                          <FiArrowUpRight aria-hidden="true" />
                        </a>
                      )}

                      {project.links?.github && (
                        <button
                          type="button"
                          onClick={(e) => handleCopyClone(e, project)}
                          tabIndex={isExpanded ? undefined : -1}
                          className="btn-secondary btn-sm"
                        >
                          {copiedId === project.id ? (
                            <>
                              <FiCheck aria-hidden="true" />
                              <span>Copied Clone Cmd</span>
                            </>
                          ) : (
                            <>
                              <FiCopy aria-hidden="true" />
                              <span>Copy git clone</span>
                            </>
                          )}
                        </button>
                      )}

                      {project.links?.readme && (
                        <a
                          href={project.links.readme}
                          target="_blank"
                          rel="noreferrer"
                          onClick={handleLinkClick}
                          tabIndex={isExpanded ? undefined : -1}
                          className="btn-secondary btn-sm"
                        >
                          <FiBookOpen aria-hidden="true" />
                          <span>Documentation</span>
                        </a>
                      )}

                      {project.links?.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          onClick={handleLinkClick}
                          tabIndex={isExpanded ? undefined : -1}
                          className="btn-secondary btn-sm"
                        >
                          <span>Live Demo</span>
                          <FiArrowUpRight aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="projects-footer-link" style={{ marginTop: '1.5rem' }}>
        <span>
          Looking for additional web apps, simulations, and backend APIs?
        </span>
        <a
          href={`${config.profile.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-link"
        >
          <span>github.com/{config.profile.handle.replace('@', '')}</span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
