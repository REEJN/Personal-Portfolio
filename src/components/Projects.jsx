import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FaBolt, FaChevronLeft, FaChevronRight, FaPause, FaPlay, FaStar } from 'react-icons/fa6';
import { PROJECT_COVERS, resolveProjectVisuals } from '../data/projectsMeta';

const DEFAULT_USERNAME = 'REEJN';
const MAX_REPOS = 10;
const AUTO_ADVANCE_MS = 5500;

const FALLBACK_PROJECTS = [
  {
    id: 101,
    name: 'SAGIP-X-BANTAY-SUNOG-',
    title: 'SAGIP-X: Bantay Sunog',
    category: 'Python',
    year: '2026',
    description:
      'Autonomous indoor firefighting robot pairing Raspberry Pi computer vision, ESP32 actuation, TinyML, and a Three.js digital twin.',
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
      'Multi-agent pipeline generating 1080p SaaS product explainer videos with Remotion, neural voiceover, and synced timelines.',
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
      'Interactive Windows Server 2012 R2 training simulator covering BIOS setup, Active Directory forests, OUs, and file sharing.',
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
      'Notion-inspired full-stack workspace app for organizing notes, to-do lists, files, folders, and schedules.',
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
      'Minimalist monochrome developer portfolio built with React 19, Vite, and live GitHub repository synchronization.',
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
      'Express.js & TypeScript backend that ingests study materials, validates AI reviewer output with Zod, and exports PDFs.',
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
      'Linux OS customization, shell automation scripts, and system environment configuration experiments.',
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
      'Structured 24-lesson web development learning track covering HTML, CSS, JavaScript, and browser fundamentals.',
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
      'Smart ESP32 embedded device that detects baby cries, automatically plays soothing lullabies, and alerts parents.',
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

export default function Projects({ showToast }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const railRef = useRef(null);
  const cardRefs = useRef([]);

  const handleCopyClone = (githubUrl, repoName) => {
    const cloneCmd = `git clone ${githubUrl}.git`;
    navigator.clipboard.writeText(cloneCmd);
    if (showToast) showToast(`Copied clone command for ${repoName}!`);
  };

  const fetchGitHubRepos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://api.github.com/users/${DEFAULT_USERNAME}/repos?sort=updated&per_page=100`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`GitHub user "${DEFAULT_USERNAME}" not found.`);
        }
        if (response.status === 403) {
          throw new Error('GitHub API rate limit reached. Showing featured repositories.');
        }
        throw new Error(`GitHub API returned status ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Invalid response payload from GitHub');
      }

      // Filter out profile README repo, sort by most stars first (descending), then latest update, limit 10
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
    } catch (err) {
      console.warn('GitHub API fetch notice:', err.message);
      setError('Showing curated top 10 repositories (live GitHub sync unavailable).');
      setProjects(FALLBACK_PROJECTS.slice(0, MAX_REPOS));
      setActiveIndex(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGitHubRepos();
  }, [fetchGitHubRepos]);

  // Automatic carousel progression
  const shouldPause = isPaused || isHovered || Boolean(selectedProject) || projects.length <= 1;

  useEffect(() => {
    if (shouldPause) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [shouldPause, projects.length, activeIndex]);

  // Smoothly keep the selected thumbnail card centered inside the horizontal selector rail
  useEffect(() => {
    const rail = railRef.current;
    const activeCard = cardRefs.current[activeIndex];
    if (!rail || !activeCard) return;

    const targetLeft =
      activeCard.offsetLeft - rail.clientWidth / 2 + activeCard.clientWidth / 2;
    rail.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex]);

  const handlePrev = () => {
    if (projects.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    if (projects.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const activeProject = projects[activeIndex] || projects[0];

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <div>
          <span className="section-number">/ 01 — TOP {MAX_REPOS} BY STARS</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="carousel-header-controls">
          <a
            href={`https://github.com/${DEFAULT_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="tag-badge carousel-repo-pill"
          >
            @{DEFAULT_USERNAME} · TOP {projects.length || MAX_REPOS} &#8599;
          </a>

          {projects.length > 1 && (
            <div className="carousel-nav-group" role="group" aria-label="Carousel controls">
              <button
                type="button"
                className="carousel-icon-btn"
                onClick={handlePrev}
                aria-label="Previous project"
                title="Previous project"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                className="carousel-icon-btn"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
                title={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              >
                {isPaused ? <FaPlay /> : <FaPause />}
              </button>
              <button
                type="button"
                className="carousel-icon-btn"
                onClick={handleNext}
                aria-label="Next project"
                title="Next project"
              >
                <FaChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>

      {loading ? (
        <div className="carousel-loading">
          <div className="status-pulse" style={{ margin: '0 auto 1rem auto', width: '12px', height: '12px' }} />
          <p>[ LOADING TOP {MAX_REPOS} REPOSITORIES FROM GITHUB ... ]</p>
        </div>
      ) : (
        <>
          {error && (
            <div className="carousel-notice">
              <span>{error}</span>
              <button type="button" onClick={fetchGitHubRepos} className="link-btn" style={{ fontSize: '0.75rem' }}>
                RETRY &#8635;
              </button>
            </div>
          )}

          {activeProject && (
            <div
              className="hero-carousel-shell"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* MAIN HERO STAGE CARD */}
              <article key={activeProject.id} className="hero-carousel-stage">
                <div className="hero-carousel-media">
                  <img
                    src={activeProject.image}
                    alt={`${activeProject.title} preview`}
                    className="hero-carousel-img"
                  />
                  <div className="hero-carousel-counter">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </div>
                  <div className="hero-carousel-stars" title={`${activeProject.stars} stars on GitHub`}>
                    <FaStar aria-hidden="true" />
                    <span>{activeProject.stars}</span>
                  </div>
                </div>

                <div className="hero-carousel-body">
                  <div className="hero-carousel-meta">
                    <span className="hero-carousel-lang">
                      {activeProject.category} · {activeProject.year}
                    </span>
                    <DifficultyIcons level={activeProject.difficulty} />
                  </div>

                  <h3 className="hero-carousel-title">{activeProject.title}</h3>
                  <p className="hero-carousel-desc">{activeProject.description}</p>

                  <div className="hero-carousel-actions">
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      GITHUB &#8599;
                    </a>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setSelectedProject(activeProject)}
                    >
                      DETAILS &rarr;
                    </button>
                    {activeProject.homepage && (
                      <a
                        href={activeProject.homepage}
                        target="_blank"
                        rel="noreferrer"
                        className="link-btn"
                        style={{ marginLeft: 'auto' }}
                      >
                        LIVE &#8599;
                      </a>
                    )}
                  </div>
                </div>

                {/* AUTO-ADVANCE PROGRESS LINE */}
                {!shouldPause && (
                  <div
                    key={`prog-${activeIndex}`}
                    className="hero-carousel-progress"
                    style={{ animationDuration: `${AUTO_ADVANCE_MS}ms` }}
                    aria-hidden="true"
                  />
                )}
              </article>

              {/* HERO SELECTION RAIL (MAX 10 MINI CARDS) */}
              <div
                ref={railRef}
                className="hero-selection-rail"
                role="tablist"
                aria-label="Select featured project"
              >
                {projects.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`hero-select-card ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <div className="hero-select-thumb-wrap">
                        <img
                          src={project.image}
                          alt=""
                          className="hero-select-thumb"
                          loading="lazy"
                        />
                        <span className="hero-select-index">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="hero-select-info">
                        <span className="hero-select-title">{project.title}</span>
                        <div className="hero-select-bottom">
                          <DifficultyIcons level={project.difficulty} />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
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
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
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
