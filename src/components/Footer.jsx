import React, { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import config from '../data/portfolio.config.json';

function getManilaTime() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'Asia/Manila',
    }).format(new Date());
  } catch {
    return new Date().toLocaleTimeString('en-US', { hour12: false });
  }
}

export default function Footer() {
  const [time, setTime] = useState(getManilaTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getManilaTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div>
        {`© ${new Date().getFullYear()} ${config.profile.name.toUpperCase()}. ALL RIGHTS RESERVED.`}
      </div>

      <div className="footer-right">
        <span>MANILA (UTC+8): {time}</span>
        <span aria-hidden="true">·</span>
        <button type="button" onClick={scrollToTop} className="footer-link">
          <span>BACK TO TOP</span>
          <FiArrowUp aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
