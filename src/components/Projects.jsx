import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FaBolt, FaStar, FaExpand } from 'react-icons/fa6';
import { PROJECT_COVERS, resolveProjectVisuals } from '../data/projectsMeta';

const DEFAULT_USERNAME = 'REEJN';
const MAX_REPOS = 10;
const AUTO_ADVANCE_MS = 7000; // Slow, calm auto-advance
const INTERACTION_COOLDOWN_MS = 5000; // Wait 5s after drag/move before resuming auto

const FALLBACK_PROJECTS = [
  {
    id: 101,
    name: 'SAGIP-X-BANTAY-SUNOG-',
    title: 'SAGIP-X: Bantay Sunog',
    category: 'Python',
    year: '2026',
    description:
      'Autonomous indoor firefighting robot with Raspberry Pi vision, ESP32 actuation, and Three.js digital twin.',
    longDescription:
      'Dual-tier autonomous indoor firefighting robotic system integrating Raspberry Pi vision, ESP32 real-time actuation, TinyML fire detection, and an interactive Three.js SLAM digital twin.',
    image: PROJECT_COVERS.embedded,
    difficulty: 3,
    tags: ['Python', 'ESP32', 'Three.js', 'TinyML'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/SAGIP-X-BANTAY-SUNOG-',
    homepage: null,
    license: null,
  },
  {
    id: 102,
    name: 'AI-SAAS-VIDEO-EXPLAINER',
    title: 'AI SaaS Video Explainer',
    category: 'TypeScript',
    year: '2026',
    description:
      'Multi-agent pipeline generating 1080p SaaS explainer videos with Remotion and neural narration.',
    longDescription:
      'Automated video production workflow built with Remotion, TypeScript, neural voiceover narration, and multi-agent scene orchestration.',
    image: PROJECT_COVERS.ai,
    difficulty: 3,
    tags: ['TypeScript', 'Remotion', 'AI Agents'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/AI-SAAS-VIDEO-EXPLAINER',
    homepage: null,
    license: null,
  },
  {
    id: 103,
    name: 'Windows-Server-simulator',
    title: 'Serverlab Simulator',
    category: 'JavaScript',
    year: '2026',
    description:
      'Interactive Windows Server 2012 R2 training simulator covering BIOS, Active Directory, and shares.',
    longDescription:
      'Browser-based Windows Server 2012 R2 mission simulator guiding learners through Ventoy boot, installation, Active Directory, and network shares.',
    image: PROJECT_COVERS.systems,
    difficulty: 3,
    tags: ['JavaScript', 'Simulation', 'Active Directory'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/Windows-Server-simulator',
    homepage: null,
    license: null,
  },
  {
    id: 104,
    name: 'LEDGER-APP',
    title: 'Ledger Workspace',
    category: 'TypeScript',
    year: '2026',
    description:
      'Notion-inspired workspace app for organizing notes, to-do lists, files, folders, and schedules.',
    longDescription:
      'Personal productivity workspace combining rich notes, task lists, file storage, folder organization, and event scheduling in one dashboard.',
    image: PROJECT_COVERS.ledger,
    difficulty: 2,
    tags: ['TypeScript', 'React', 'Workspace'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/LEDGER-APP',
    homepage: 'https://notion-app-source.vercel.app',
    license: null,
  },
  {
    id: 105,
    name: 'Personal-Portfolio',
    title: 'Personal Portfolio',
    category: 'JavaScript',
    year: '2026',
    description:
      'Minimalist monochrome portfolio built with React 19, Vite, and live GitHub repository sync.',
    longDescription:
      'High-contrast personal web portfolio featuring dynamic GitHub API repository synchronization, light/dark themes, and responsive layout grids.',
    image: PROJECT_COVERS.web,
    difficulty: 2,
    tags: ['React 19', 'Vite', 'GitHub API'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/Personal-Portfolio',
    homepage: 'https://personal-portfolio-jenree.vercel.app',
    license: 'MIT',
  },
  {
    id: 106,
    name: 'AI-Study-Reviewer-Backend',
    title: 'AI Study Reviewer API',
    category: 'TypeScript',
    year: '2026',
    description:
      'Express & TypeScript backend ingesting study files, validating AI output with Zod, and exporting PDFs.',
    longDescription:
      'Structured Express.js + TypeScript API pipeline handling document ingestion, normalization, Zod schema validation, and PDFKit study guide generation.',
    image: PROJECT_COVERS.ai,
    difficulty: 3,
    tags: ['TypeScript', 'Express', 'Zod', 'PDFKit'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/AI-Study-Reviewer-Backend',
    homepage: null,
    license: null,
  },
  {
    id: 107,
    name: 'OBUNTUs',
    title: 'OBUNTUs Systems Lab',
    category: 'Linux',
    year: '2026',
    description:
      'Linux OS customization, shell automation scripts, and system environment configuration tools.',
    longDescription:
      'Collection of Ubuntu system configuration utilities, shell scripts, and environment tooling experiments.',
    image: PROJECT_COVERS.systems,
    difficulty: 2,
    tags: ['Linux', 'Ubuntu', 'Shell'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/OBUNTUs',
    homepage: null,
    license: null,
  },
  {
    id: 108,
    name: 'Web-Dev-For-Beginners',
    title: 'Web Dev Curriculum',
    category: 'JavaScript',
    year: '2026',
    description:
      '24-lesson web development learning track covering HTML, CSS, JavaScript, and browser fundamentals.',
    longDescription:
      '24-lesson, 12-week web development curriculum exploring HTML, CSS, JavaScript, and accessible front-end practices.',
    image: PROJECT_COVERS.web,
    difficulty: 1,
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/Web-Dev-For-Beginners',
    homepage: null,
    license: null,
  },
  {
    id: 109,
    name: 'Login-and-registers-system',
    title: 'WinForms Auth System',
    category: 'Visual Basic .NET',
    year: '2026',
    description:
      'Desktop login and user registration application engineered with VB.NET and Windows Forms UI.',
    longDescription:
      'Windows Forms desktop authentication and account registration module built using Visual Basic .NET.',
    image: PROJECT_COVERS.systems,
    difficulty: 1,
    tags: ['VB.NET', 'WinForms', 'Desktop'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/Login-and-registers-system',
    homepage: null,
    license: null,
  },
  {
    id: 110,
    name: 'Baby-Crying-Smart-Device-ESP32',
    title: 'ESP32 Baby Cry Monitor',
    category: 'Embedded',
    year: '2026',
    description:
      'Smart ESP32 device that detects baby cries, plays soothing lullabies, and alerts parents.',
    longDescription:
      'ESP32 hardware project utilizing acoustic cry detection to trigger automated lullaby playback and parent alert notifications.',
    image: PROJECT_COVERS.embedded,
    difficulty: 3,
    tags: ['ESP32', 'Embedded', 'IoT', 'Audio'],
    stars: 1,
    forks: 0,
    openIssues: 0,
    githubUrl: 'https://github.com/REEJN/Baby-Crying-Smart-Device-ESP32',
    homepage: null,
    license: null,
  },
];

function DifficultyIcons({ level }) {
  const clamped = Math.max(1, Math.min(3, level || 1));
  return (
    <span
      className="difficulty-icons"
      role="img"
      aria-label={`Difficulty level ${clamped} of 3`}
      title={`Difficulty ${clamped}/3`}
    >
      {[1, 2, 3].map((step) => (
        <FaBolt
          key={step}
          aria-hidden="true"
          className={`difficulty-bolt ${step <= clamped ? 'is-active' : 'is-dim'}`}
        />
      ))}
    </span>
  );
}

// Shortest circular offset in range [-floor(n/2), +ceil(n/2)]
function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function Projects({ showToast }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cooldownPaused, setCooldownPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const dragRef = useRef({ active: false, startX: 0, latestDelta: 0, moved: false });
  const suppressClickRef = useRef(false);
  const cooldownTimerRef = useRef(null);

  const triggerCooldown = useCallback(() => {
    setCooldownPaused(true);
    if (cooldownTimerRef.current) {
      clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = setTimeout(() => {
      setCooldownPaused(false);
      cooldownTimerRef.current = null;
    }, INTERACTION_COOLDOWN_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current) {
        clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        triggerCooldown();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, triggerCooldown]);

  const handleCopyClone = (githubUrl, repoName) => {
    const cloneCmd = `git clone ${githubUrl}.git`;
    navigator.clipboard.writeText(cloneCmd);
    if (showToast) showToast(`Copied clone command for ${repoName}!`);
  };

  const fetchGitHubRepos = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.github.com/users/${DEFAULT_USERNAME}/repos?sort=updated&per_page=100`
      );

      if (!response.ok) {
        throw new Error(`GitHub API returned status ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Invalid response payload from GitHub');
      }

      const topRepos = data
        .filter((repo) => repo.name.toLowerCase() !== DEFAULT_USERNAME.toLowerCase())
        .sort((a, b) => {
          if (b.stargazers_count !== a.stargazers_count) {
            return b.stargazers_count - a.stargazers_count;
          }
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        })
        .slice(0, MAX_REPOS);

      if (topRepos.length === 0) {
        setProjects(FALLBACK_PROJECTS.slice(0, MAX_REPOS));
        setLoading(false);
        return;
      }

      const formattedRepos = topRepos.map((repo) => {
        const visuals = resolveProjectVisuals(repo);
        const primaryTag = repo.language || 'Software';
        const allTags = Array.from(new Set([primaryTag, ...(repo.topics || [])]));

        return {
          id: repo.id,
          name: repo.name,
          title: visuals.title,
          category: primaryTag,
          year: repo.updated_at ? new Date(repo.updated_at).getFullYear().toString() : '2026',
          description: visuals.description,
          longDescription: `${visuals.description} Maintained by @${repo.owner.login} on GitHub.`,
          image: visuals.image,
          difficulty: visuals.difficulty,
          tags: allTags,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          openIssues: repo.open_issues_count,
          githubUrl: repo.html_url,
          homepage: repo.homepage && repo.homepage.startsWith('http') ? repo.homepage : null,
          license: repo.license ? repo.license.spdx_id || repo.license.name : null,
        };
      });

      setProjects(formattedRepos);
      setActiveIndex(0);
    } catch {
      setProjects(FALLBACK_PROJECTS.slice(0, MAX_REPOS));
      setActiveIndex(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGitHubRepos();
  }, [fetchGitHubRepos]);

  // Auto-runs from the start; pauses during hover, drag, expanded card, or 5s post-interaction cooldown
  const shouldPause =
    cooldownPaused || isHovered || isDragging || Boolean(selectedProject) || projects.length <= 1;

  useEffect(() => {
    if (shouldPause) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [shouldPause, projects.length, activeIndex]);

  const handlePointerDown = (e) => {
    if (projects.length <= 1) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    dragRef.current = {
      active: true,
      startX: e.clientX,
      latestDelta: 0,
      moved: false,
    };
    setIsDragging(true);
    setDragOffset(0);
  };

  useEffect(() => {
    if (!isDragging) return undefined;

    const handleWindowMove = (e) => {
      if (!dragRef.current.active) return;
      const rawDelta = e.clientX - dragRef.current.startX;
      if (Math.abs(rawDelta) > 12) {
        dragRef.current.moved = true;
      }
      const clamped = Math.abs(rawDelta) > 4 ? Math.max(-340, Math.min(340, rawDelta)) : 0;
      dragRef.current.latestDelta = clamped;
      setDragOffset(clamped);
    };

    const handleWindowUp = () => {
      if (!dragRef.current.active) return;
      const delta = dragRef.current.latestDelta;
      const didMove = dragRef.current.moved;

      dragRef.current.active = false;
      setIsDragging(false);
      setDragOffset(0);

      if (didMove) {
        suppressClickRef.current = true;
        triggerCooldown();
        setTimeout(() => {
          suppressClickRef.current = false;
        }, 80);
      }

      if (projects.length > 1 && Math.abs(delta) >= 40) {
        const steps = Math.abs(delta) >= 210 ? 2 : 1;
        if (delta < 0) {
          setActiveIndex((prev) => (prev + steps) % projects.length);
        } else {
          setActiveIndex((prev) => (prev - steps + projects.length) % projects.length);
        }
        triggerCooldown();
      }
    };

    window.addEventListener('pointermove', handleWindowMove);
    window.addEventListener('pointerup', handleWindowUp);
    window.addEventListener('pointercancel', handleWindowUp);

    return () => {
      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowUp);
      window.removeEventListener('pointercancel', handleWindowUp);
    };
  }, [isDragging, projects.length, triggerCooldown]);

  const handleSelectSlide = (idx) => {
    setActiveIndex(idx);
    triggerCooldown();
  };

  const handleCloseExpanded = () => {
    setSelectedProject(null);
    triggerCooldown();
  };

  return (
    <section id="projects" className="section">
      <div className="swipe-section-head">
        <div className="swipe-kicker-row">
          <span className="swipe-kicker-line" aria-hidden="true" />
          <span className="section-number" style={{ marginBottom: 0 }}>
            / 01 — TOP {MAX_REPOS} BY STARS
          </span>
          <span className="swipe-kicker-line" aria-hidden="true" />
        </div>
        <h2 className="swipe-section-title">Featured Projects</h2>
        <div className="swipe-subbar">
          <a
            href={`https://github.com/${DEFAULT_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="tag-badge carousel-repo-pill"
          >
            @{DEFAULT_USERNAME} · {projects.length || MAX_REPOS} REPOS &#8599;
          </a>
        </div>
      </div>

      {loading ? (
        <div className="carousel-loading">
          <div className="status-pulse" style={{ margin: '0 auto 1rem auto', width: '12px', height: '12px' }} />
          <p>[ LOADING TOP {MAX_REPOS} REPOSITORIES FROM GITHUB ... ]</p>
        </div>
      ) : (
        <div
          className="swipe-carousel-viewport"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Ambient soft spotlight behind center card */}
          <div className="swipe-center-glow" aria-hidden="true" />

          <div
            className={`swipe-carousel-track ${isDragging ? 'is-dragging' : ''}`}
            role="region"
            aria-label="Featured projects carousel — drag left or right to browse"
            onPointerDown={handlePointerDown}
          >
            {projects.map((project, idx) => {
              const offset = getCircularOffset(idx, activeIndex, projects.length);
              const absOffset = Math.abs(offset);
              const isCenter = offset === 0;
              const isVisible = absOffset <= 3;

              return (
                <article
                  key={project.id}
                  tabIndex={absOffset <= 2 ? 0 : -1}
                  className={`swipe-card ${isCenter ? 'is-center' : ''} ${!isVisible ? 'is-hidden' : ''}`}
                  style={{
                    transform: `translate3d(calc(${offset} * var(--swipe-step) + ${dragOffset}px), 0, 0) scale(${
                      isCenter ? 1.05 : absOffset === 1 ? 0.94 : 0.86
                    })`,
                    zIndex: 10 - absOffset,
                    opacity:
                      absOffset > 2
                        ? isDragging && absOffset === 3
                          ? 0.42
                          : 0
                        : isCenter
                          ? 1
                          : absOffset === 1
                            ? 0.86
                            : 0.62,
                    pointerEvents: absOffset <= 2 ? 'auto' : 'none',
                  }}
                  onClick={() => {
                    if (suppressClickRef.current) return;
                    if (isCenter) {
                      setSelectedProject(project);
                    } else {
                      handleSelectSlide(idx);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isCenter) {
                        setSelectedProject(project);
                      } else {
                        handleSelectSlide(idx);
                      }
                    }
                  }}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="swipe-card-bg"
                    draggable={false}
                  />
                  <div className="swipe-card-scrim" aria-hidden="true" />

                  <div className="swipe-card-top">
                    <span className="swipe-card-stars" title={`${project.stars} stars`}>
                      <FaStar aria-hidden="true" />
                      <span>{project.stars}</span>
                    </span>
                    <div className="swipe-card-top-right">
                      <DifficultyIcons level={project.difficulty} />
                      {isCenter && (
                        <span className="swipe-card-expand-badge" aria-hidden="true" title="Click to expand">
                          <FaExpand />
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="swipe-card-bottom">
                    <span className="swipe-card-cat">{project.category}</span>
                    <h3 className="swipe-card-title">{project.title}</h3>
                    <p className="swipe-card-desc">{project.description}</p>
                    <span className="swipe-card-accent-bar" aria-hidden="true" />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Subtle progress dots */}
          <div className="swipe-dots-row" role="tablist" aria-label="Project slides">
            {projects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Select ${project.title}`}
                className={`swipe-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => handleSelectSlide(idx)}
              />
            ))}
          </div>
        </div>
      )}

      {/* EXPANDED FLOATING PROJECT CARD */}
      {selectedProject && (
        <div
          className="modal-overlay floating-card-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} expanded details`}
          onClick={handleCloseExpanded}
        >
          <div className="modal-content floating-card-expanded" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="section-number">
                  {selectedProject.year} / {selectedProject.category}
                </span>
                <h3 style={{ fontSize: '1.65rem', marginTop: '0.25rem' }}>{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={handleCloseExpanded}
                aria-label="Close expanded card"
              >
                &times;
              </button>
            </div>

            <div className="modal-preview-frame">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="modal-preview-img"
              />
            </div>

            <p style={{ fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.25rem' }}>
              {selectedProject.longDescription}
            </p>

            <div className="modal-stats-strip">
              <div>
                <span className="modal-stat-label">STARS</span>
                <strong>{selectedProject.stars}</strong>
              </div>
              <div>
                <span className="modal-stat-label">FORKS</span>
                <strong>{selectedProject.forks}</strong>
              </div>
              <div>
                <span className="modal-stat-label">DIFFICULTY</span>
                <DifficultyIcons level={selectedProject.difficulty} />
              </div>
              <div>
                <span className="modal-stat-label">LICENSE</span>
                <strong>{selectedProject.license || 'N/A'}</strong>
              </div>
            </div>

            <div style={{ marginBottom: '1.75rem' }}>
              <h4 style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                TECHNOLOGY &amp; TOPICS
              </h4>
              <div className="project-tags" style={{ marginBottom: 0 }}>
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="tag-badge" style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                VIEW ON GITHUB &#8599;
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => handleCopyClone(selectedProject.githubUrl, selectedProject.name)}
              >
                CLONE CMD
              </button>
              {selectedProject.homepage && (
                <a
                  href={selectedProject.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  LIVE DEMO &#8599;
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
