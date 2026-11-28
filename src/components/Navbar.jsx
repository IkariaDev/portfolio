import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { id: 'about', label: 'Über mich', href: '#about' },
  { id: 'skills', label: 'Kompetenzen', href: '#skills' },
  { id: 'projects', label: 'Projekte', href: '#projects' },
  { id: 'faq', label: 'Steckbrief & FAQ', href: '#faq' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('about');
  const reduce = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pill-nav-wrapper">
      <nav className="pill-nav" aria-label="Hauptnavigation">
        <a href="#top" className="pill-logo" aria-label="Ilias Kapusta – Zum Seitenanfang">
          <span className="pill-logo-dot" aria-hidden="true" />
          <span className="pill-logo-text">Ilias Kapusta</span>
        </a>

        <ul className="pill-links">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.href}>
                <a href={link.href} className={`pill-link ${isActive ? 'active' : ''}`}>
                  {isActive && (
                    <motion.span
                      layoutId="brand-nav-active"
                      className="pill-link-bg"
                      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="pill-link-text">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="pill-actions">
          <a href="#contact" className="pill-cta">
            Kontakt
          </a>

          <button
            type="button"
            className="pill-menu-toggle"
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="pill-mobile-drawer">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="pill-mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        .pill-nav-wrapper {
          position: fixed;
          top: 16px;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 32px);
          max-width: 960px;
          z-index: 50;
          pointer-events: none;
        }

        /* Web frosted-glass approximation in site colors */
        .pill-nav {
          pointer-events: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 8px 10px 8px 18px;
          background: linear-gradient(
            135deg,
            rgba(32, 32, 32, 0.64) 0%,
            rgba(18, 18, 18, 0.48) 100%
          );
          backdrop-filter: blur(22px) saturate(180%);
          -webkit-backdrop-filter: blur(22px) saturate(180%);
          color: var(--text-main);
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow:
            0 14px 36px rgba(0, 0, 0, 0.48),
            inset 0 1px 0 rgba(255, 255, 255, 0.18),
            inset 0 -1px 0 rgba(224, 241, 31, 0.1);
        }

        @media (prefers-reduced-transparency: reduce) {
          .pill-nav {
            background: #181818;
            backdrop-filter: none;
            -webkit-backdrop-filter: none;
          }
        }

        .pill-logo {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-heading);
          font-size: 20px;
          font-weight: 900;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          color: var(--accent-color);
          white-space: nowrap;
        }

        .pill-logo-dot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background-color: var(--accent-color);
          box-shadow: 0 0 10px rgba(224, 241, 31, 0.6);
          flex-shrink: 0;
        }

        .pill-links {
          display: flex;
          align-items: center;
          gap: 6px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .pill-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          padding: 6px 12px;
          border-radius: 999px;
          font-family: var(--font-ui);
          font-size: 13px;
          font-weight: 600;
          color: rgba(240, 240, 240, 0.72);
          transition: color 0.18s ease;
          white-space: nowrap;
        }

        .pill-link.active {
          color: var(--accent-color);
        }

        .pill-link:hover {
          color: var(--text-main);
        }

        .pill-link-bg {
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: rgba(224, 241, 31, 0.12);
          border: 1px solid rgba(224, 241, 31, 0.28);
          z-index: 0;
        }

        .pill-link-text {
          position: relative;
          z-index: 1;
        }

        .pill-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pill-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 18px;
          border-radius: 999px;
          border: 1.5px solid var(--accent-color);
          font-family: var(--font-ui);
          font-size: 13px;
          font-weight: 700;
          color: var(--accent-color);
          background: rgba(224, 241, 31, 0.08);
          transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
          white-space: nowrap;
        }

        .pill-cta:hover {
          background-color: var(--accent-color);
          color: #121212;
        }

        .pill-cta:active {
          transform: scale(0.97);
        }

        .pill-menu-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.06);
          color: var(--text-main);
          cursor: pointer;
        }

        .pill-mobile-drawer {
          pointer-events: auto;
          margin-top: 8px;
          padding: 12px 18px;
          border-radius: 20px;
          background: rgba(20, 20, 20, 0.9);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .pill-mobile-link {
          font-family: var(--font-ui);
          font-size: 14px;
          font-weight: 600;
          color: var(--text-main);
          padding: 6px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .pill-mobile-link:last-child {
          border-bottom: none;
        }

        @media (max-width: 768px) {
          .pill-links {
            display: none;
          }
          .pill-menu-toggle {
            display: inline-flex;
          }
        }
      `}</style>
    </header>
  );
}
