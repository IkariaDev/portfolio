import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Über mich', href: '#about' },
  { label: 'Kompetenzen', href: '#skills' },
  { label: 'Projekte', href: '#projects' },
  { label: 'Steckbrief & FAQ', href: '#faq' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pill-nav-wrapper">
      <nav className="pill-nav" aria-label="Hauptnavigation">
        <a href="#top" className="pill-logo" aria-label="Ilias Kapusta – Zum Seitenanfang">
          <span className="pill-logo-dot" aria-hidden="true" />
          <span className="pill-logo-text">Ilias Kapusta</span>
        </a>

        <ul className="pill-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="pill-link">
                {link.label}
              </a>
            </li>
          ))}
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
          max-width: 928px;
          z-index: 50;
          pointer-events: none;
        }

        .pill-nav {
          pointer-events: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 8px 10px 8px 18px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #121212;
          border-radius: 999px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(18, 18, 18, 0.08);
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
          color: #121212;
          white-space: nowrap;
        }

        .pill-logo-dot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background-color: #121212;
          box-shadow: inset 0 0 0 3px var(--accent-color);
          flex-shrink: 0;
        }

        .pill-links {
          display: flex;
          align-items: center;
          gap: 20px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .pill-link {
          font-family: var(--font-ui);
          font-size: 13px;
          font-weight: 600;
          color: rgba(18, 18, 18, 0.72);
          transition: color 0.18s ease;
          white-space: nowrap;
        }

        .pill-link:hover {
          color: #121212;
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
          border: 1.5px solid #121212;
          font-family: var(--font-ui);
          font-size: 13px;
          font-weight: 700;
          color: #121212;
          background: transparent;
          transition: background-color 0.2s ease, color 0.2s ease;
          white-space: nowrap;
        }

        .pill-cta:hover {
          background-color: #121212;
          color: var(--accent-color);
        }

        .pill-menu-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 999px;
          border: 1px solid rgba(18, 18, 18, 0.18);
          background: transparent;
          color: #121212;
          cursor: pointer;
        }

        .pill-mobile-drawer {
          pointer-events: auto;
          margin-top: 8px;
          padding: 12px 18px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.97);
          backdrop-filter: blur(12px);
          color: #121212;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
        }

        .pill-mobile-link {
          font-family: var(--font-ui);
          font-size: 14px;
          font-weight: 600;
          color: #121212;
          padding: 6px 0;
          border-bottom: 1px solid rgba(18, 18, 18, 0.08);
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
          .pill-cta {
            padding: 7px 14px;
          }
        }
      `}</style>
    </header>
  );
}
