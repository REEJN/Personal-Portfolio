import React, { useState } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiVite,
  SiHtml5,
  SiTailwindcss,
  SiThreedotjs,
  SiNodedotjs,
  SiExpress,
  SiZod,
  SiMongodb,
  SiSupabase,
  SiPython,
  SiPytorch,
  SiTensorflow,
  SiOpencv,
  SiGooglegemini,
  SiCplusplus,
  SiEspressif,
  SiRaspberrypi,
  SiArduino,
  SiPlatformio,
  SiGit,
  SiLinux,
  SiVercel,
  SiPostman,
  SiFigma,
} from 'react-icons/si';
import { FiServer, FiLayers, FiVideo, FiCpu, FiBox, FiTerminal } from 'react-icons/fi';
import { FaBrain, FaMicrochip, FaFilePdf, FaCss3Alt } from 'react-icons/fa6';
import { TbBrandVscode } from 'react-icons/tb';
import { useReveal } from '../hooks/useReveal';
import config from '../data/portfolio.config.json';

const SKILL_ICON_MAP = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  vite: SiVite,
  html5: SiHtml5,
  css3: FaCss3Alt,
  tailwindcss: SiTailwindcss,
  threejs: SiThreedotjs,
  video: FiVideo,
  nodejs: SiNodedotjs,
  express: SiExpress,
  server: FiServer,
  zod: SiZod,
  mongodb: SiMongodb,
  supabase: SiSupabase,
  layers: FiLayers,
  pdf: FaFilePdf,
  python: SiPython,
  pytorch: SiPytorch,
  tensorflow: SiTensorflow,
  brain: FaBrain,
  opencv: SiOpencv,
  gemini: SiGooglegemini,
  cube: FiBox,
  cplusplus: SiCplusplus,
  espressif: SiEspressif,
  raspberrypi: SiRaspberrypi,
  cpu: FiCpu,
  arduino: SiArduino,
  platformio: SiPlatformio,
  microchip: FaMicrochip,
  git: SiGit,
  linux: SiLinux,
  vercel: SiVercel,
  vscode: TbBrandVscode,
  postman: SiPostman,
  figma: SiFigma,
};

export default function Skills() {
  const categories = Array.isArray(config.skillCategories) ? config.skillCategories : [];
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [sectionRef, isVisible] = useReveal();

  const totalSkills = categories.reduce(
    (sum, cat) => sum + (Array.isArray(cat.skills) ? cat.skills.length : 0),
    0
  );

  const visibleCategories =
    activeCategory === 'ALL'
      ? categories
      : categories.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-header">
        <div>
          <span className="section-eyebrow">
            / 03 — Capabilities ({totalSkills} Tools &amp; Technologies)
          </span>
          <h2 className="section-title">Technical Stack</h2>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'ALL'}
            className={`filter-tab ${activeCategory === 'ALL' ? 'is-active' : ''}`}
            onClick={() => setActiveCategory('ALL')}
          >
            ALL
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-tab ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.id}
            </button>
          ))}
        </div>
      </div>

      <div className="skills-grid">
        {visibleCategories.map((cat) => (
          <div key={cat.id} className="skill-category-card">
            <div className="category-header">
              <h3 className="category-title">{cat.title}</h3>
              <span className="category-count">
                {String(cat.skills.length).padStart(2, '0')}
              </span>
            </div>

            <div className="skill-list">
              {cat.skills.map((skill) => {
                const IconComponent = SKILL_ICON_MAP[skill.icon] || FiTerminal;
                return (
                  <span key={skill.name} className="skill-pill">
                    <span className="skill-icon" aria-hidden="true">
                      <IconComponent />
                    </span>
                    <span>{skill.name}</span>
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
