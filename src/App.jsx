import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FiMail, FiCheck } from 'react-icons/fi';

import Header from './components/Header';
import Hero from './components/Hero';
import CredentialsCarousel from './components/CredentialsCarousel';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './App.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [hideFloatingCta, setHideFloatingCta] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Hide floating Quick Message pill when the inline Contact section is visible
  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHideFloatingCta(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.15 }
    );
    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div
        className="ambient-spotlight"
        style={{
          background: `radial-gradient(640px circle at ${mousePos.x}px ${mousePos.y}px, var(--spotlight-color), transparent 72%)`,
        }}
        aria-hidden="true"
      />

      <div className="page-container">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          showToast={showToast}
        />

        <main>
          <Hero
            onOpenContact={() => setIsContactModalOpen(true)}
            showToast={showToast}
          />
          <CredentialsCarousel />
          <Projects showToast={showToast} />
          <Experience />
          <Skills />
          <Contact
            isModalOpen={isContactModalOpen}
            onCloseModal={() => setIsContactModalOpen(false)}
            showToast={showToast}
          />
        </main>

        <Footer />
      </div>

      <button
        type="button"
        onClick={() => setIsContactModalOpen(true)}
        className={`floating-cta ${hideFloatingCta || isContactModalOpen ? 'is-hidden' : ''}`}
        aria-label="Open quick message form"
      >
        <FiMail aria-hidden="true" />
        <span>Quick Message</span>
      </button>

      {toastMessage && (
        <div className="toast-notification" role="status" aria-live="polite">
          <FiCheck aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}

export default App;
