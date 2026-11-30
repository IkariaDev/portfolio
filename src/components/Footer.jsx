import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="giant-footer" aria-label="Footer">
      <div className="giant-footer-inner">
        <div className="giant-footer-columns">
          <div className="giant-footer-col giant-footer-brand">
            <p className="giant-footer-tagline">
              Offizielles Portfolio von <strong>Ilias Kapusta</strong> – Schüler, Entwickler und Creator aus Niederösterreich, Österreich.
            </p>
          </div>

          <div className="giant-footer-col">
            <h2 className="giant-footer-heading">Navigation</h2>
            <ul className="giant-footer-list">
              <li><a href="/#about">Über Ilias Kapusta</a></li>
              <li><a href="/#skills">Kompetenzen</a></li>
              <li><a href="/#projects">Portfolio &amp; Projekte</a></li>
              <li><a href="/#education">Ausbildung</a></li>
              <li><a href="/#faq">Steckbrief &amp; FAQ</a></li>
            </ul>
          </div>

          <div className="giant-footer-col">
            <h2 className="giant-footer-heading">Projekte</h2>
            <ul className="giant-footer-list">
              <li>
                <a href="https://hosting.ikaria.dev" target="_blank" rel="noopener noreferrer">
                  Hosting.ikaria.dev <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://cookary.ikaria.dev" target="_blank" rel="noopener noreferrer">
                  Cookary <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@ikariagames" target="_blank" rel="noopener noreferrer">
                  Ikaria Games <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://tmk.kirchstetten.org/" target="_blank" rel="noopener noreferrer">
                  TMK Kirchstetten <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="giant-footer-col">
            <h2 className="giant-footer-heading">Details &amp; Notizen</h2>
            <ul className="giant-footer-list">
              <li><a href="/projekte/hosting-ikaria-dev">Homeserver &amp; Hosting</a></li>
              <li><a href="/projekte/cookary">Cookary im Detail</a></li>
              <li><a href="/blog/github-pages-ssr-prerendering">React auf GitHub Pages</a></li>
              <li><a href="/blog/homeserver-proxmox-setup">Proxmox-Setup</a></li>
            </ul>
          </div>

          <div className="giant-footer-col">
            <h2 className="giant-footer-heading">Kontakt &amp; Profile</h2>
            <ul className="giant-footer-list">
              <li><a href="mailto:contact@ikaria.dev">contact@ikaria.dev</a></li>
              <li>
                <a href="https://github.com/IkariaDev" target="_blank" rel="noopener noreferrer me">
                  GitHub (@IkariaDev) <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@ikariagames" target="_blank" rel="noopener noreferrer">
                  YouTube (@ikariagames) <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li><a href="/#contact">Kontaktformular</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Giant Full-Width Wordmark SVG */}
      <div className="giant-wordmark-wrap" aria-hidden="true">
        <svg
          className="giant-wordmark-svg"
          viewBox="0 0 1200 175"
          width="100%"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Ilias Kapusta"
        >
          <text
            x="600"
            y="152"
            textAnchor="middle"
            fill="#121212"
            fontFamily="'Big Shoulders Display', 'Big Shoulders', sans-serif"
            fontWeight="900"
            fontSize="182"
            letterSpacing="-3"
          >
            ILIAS KAPUSTA
          </text>
        </svg>
      </div>

      <style>{`
        .giant-footer {
          position: sticky;
          bottom: 0;
          z-index: 1;
          width: 100%;
          background-color: var(--accent-color);
          color: #121212;
          padding-top: 56px;
          overflow: hidden;
        }

        .giant-footer-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px 36px 24px;
        }

        .giant-footer-columns {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 36px;
          align-items: start;
        }

        .giant-footer-tagline {
          font-size: 16px;
          line-height: 1.6;
          color: rgba(18, 18, 18, 0.88);
          max-width: 320px;
          margin-bottom: 16px;
        }

        .giant-footer-meta {
          font-family: var(--font-ui);
          font-size: 13px;
          font-weight: 600;
          color: rgba(18, 18, 18, 0.65);
        }

        .giant-footer-heading {
          font-family: var(--font-heading);
          font-size: 20px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: #121212;
          margin-bottom: 14px;
        }

        .giant-footer-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 0;
          margin: 0;
        }

        .giant-footer-list a {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 15px;
          font-weight: 600;
          color: rgba(18, 18, 18, 0.82);
          transition: opacity 0.18s ease, transform 0.18s ease;
        }

        .giant-footer-list a:hover {
          color: #121212;
          opacity: 1;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .giant-wordmark-wrap {
          width: 100%;
          padding: 0 12px;
          line-height: 0;
          user-select: none;
        }

        .giant-wordmark-svg {
          display: block;
          width: 100%;
          height: auto;
        }

        @media (max-width: 900px) {
          .giant-footer-columns {
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }
        }

        @media (max-width: 768px) {
          .giant-footer {
            position: relative;
            padding-top: 40px;
          }

          .giant-footer-inner {
            padding: 0 16px 24px 16px;
          }

          .giant-footer-columns {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .giant-wordmark-wrap {
            padding: 0 4px;
          }
        }
      `}</style>
    </footer>
  );
}
