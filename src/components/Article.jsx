import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { getRelated } from '../content/pages';

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('de-AT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch {
    return iso;
  }
}

export default function Article({ page }) {
  const related = getRelated(page);
  const backTo = page.section === 'projekte' ? '/#projects' : '/#about';

  return (
    <div className="portfolio-app" id="top">
      <Navbar />
      <div className="page-content-wrapper">
        <main className="main-container article-shell">
          <article className="article">
            <Link className="article-back" to={backTo}>
              <ArrowLeft size={16} aria-hidden="true" />
              {page.section === 'projekte' ? 'Zurück zu den Projekten' : 'Zurück zur Startseite'}
            </Link>

            <header className="article-head">
              <span className="article-cat">{page.category}</span>
              {page.kicker && <p className="article-kicker">{page.kicker}</p>}
              <h1 className="article-title">{page.h1}</h1>
              <p className="article-lead">{page.excerpt}</p>
              <div className="article-meta">
                <span>{formatDate(page.date)}</span>
                <span className="dot" aria-hidden="true" />
                <span>{page.readingTime} Min. Lesezeit</span>
                <span className="dot" aria-hidden="true" />
                <span>Ilias Kapusta</span>
              </div>
            </header>

            <figure className="article-figure">
              <img
                src={page.hero}
                alt={page.heroAlt}
                width="1200"
                height="700"
                fetchPriority="high"
                decoding="async"
              />
              {page.heroCredit && <figcaption>{page.heroCredit}</figcaption>}
            </figure>

            <section className="article-facts" aria-label="Kurzüberblick">
              <h2 className="article-facts-title">Kurzüberblick</h2>
              <dl>
                {page.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <div className="article-body">
              {page.sections.map((s) => (
                <section key={s.h2}>
                  <h2>{s.h2}</h2>
                  {(s.p || []).map((text) => (
                    <p key={text.slice(0, 40)}>{text}</p>
                  ))}
                  {s.list && (
                    <ul>
                      {s.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {page.tags?.length > 0 && (
              <div className="article-tags">
                {page.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            )}

            {page.links?.length > 0 && (
              <div className="article-cta">
                {page.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}

            {related.length > 0 && (
              <nav className="article-related" aria-label="Weiterlesen">
                <h2>Weiterlesen</h2>
                <ul>
                  {related.map((r) => (
                    <li key={r.path}>
                      <Link to={r.path}>
                        <span className="related-cat">{r.category}</span>
                        <span className="related-title">{r.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </article>
        </main>
      </div>
      <Footer />

      <style>{`
        .article-shell {
          padding-top: 96px;
          padding-bottom: 64px;
          max-width: 820px;
          margin: 0 auto;
        }

        .article { width: 100%; }

        .article-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-ui);
          font-size: 13px;
          letter-spacing: 0.04em;
          color: var(--text-muted);
          text-decoration: none;
          margin-bottom: 32px;
          transition: color 0.2s ease;
        }
        .article-back:hover { color: var(--accent-color); }

        .article-cat {
          display: inline-block;
          font-family: var(--font-ui);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--accent-color);
          border: 1px solid rgba(224, 241, 31, 0.35);
          border-radius: 999px;
          padding: 6px 14px;
          margin-bottom: 20px;
        }

        .article-kicker {
          font-family: var(--font-heading);
          font-size: clamp(20px, 2.4vw, 30px);
          font-weight: 900;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          color: var(--accent-color);
          margin: 0 0 6px;
          line-height: 1;
        }

        .article-title {
          font-family: var(--font-heading);
          font-size: clamp(30px, 4vw, 52px);
          font-weight: 900;
          line-height: 1.02;
          letter-spacing: -0.015em;
          text-transform: uppercase;
          margin: 0 0 18px;
          color: var(--text-main);
          max-width: 22ch;
        }

        .article-lead {
          font-size: 19px;
          line-height: 1.65;
          color: rgba(240, 240, 240, 0.82);
          margin: 0 0 24px;
        }

        .article-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          font-family: var(--font-ui);
          font-size: 12.5px;
          color: var(--text-muted);
          padding-bottom: 28px;
          border-bottom: 1px solid var(--line-color);
        }
        .article-meta .dot {
          width: 3px; height: 3px; border-radius: 50%;
          background: rgba(240, 240, 240, 0.35);
        }

        .article-figure figcaption {
          font-family: var(--font-ui);
          font-size: 11.5px;
          color: var(--text-muted);
          padding: 8px 2px 0;
        }

        .article-figure {
          margin: 36px 0 40px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid var(--line-color);
          background: var(--card-bg);
          aspect-ratio: 16 / 9;
        }
        .article-figure img {
          width: 100%; height: 100%;
          object-fit: cover; display: block;
        }

        .article-facts {
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          border-radius: 16px;
          padding: 24px 26px;
          margin-bottom: 44px;
        }
        .article-facts-title {
          font-family: var(--font-ui);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--accent-color);
          margin: 0 0 16px;
        }
        .article-facts dl {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px 28px;
          margin: 0;
        }
        .article-facts dt {
          font-family: var(--font-ui);
          font-size: 11.5px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 4px;
        }
        .article-facts dd {
          margin: 0;
          font-size: 15px;
          line-height: 1.5;
          color: var(--text-main);
        }

        .article-body section { margin-bottom: 40px; }
        .article-body h2 {
          font-family: var(--font-heading);
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 800;
          line-height: 1.1;
          margin: 0 0 16px;
          color: var(--accent-color);
        }
        .article-body p {
          font-size: 17px;
          line-height: 1.75;
          color: rgba(240, 240, 240, 0.86);
          margin: 0 0 18px;
        }
        .article-body ul {
          margin: 0 0 18px;
          padding-left: 20px;
        }
        .article-body li {
          font-size: 16.5px;
          line-height: 1.7;
          color: rgba(240, 240, 240, 0.8);
          margin-bottom: 8px;
        }

        .article-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 24px 0 0;
          border-top: 1px solid var(--line-color);
        }
        .article-tags span {
          font-family: var(--font-ui);
          font-size: 11.5px;
          letter-spacing: 0.04em;
          color: rgba(240, 240, 240, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 999px;
          padding: 5px 12px;
        }

        .article-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 28px;
        }
        .article-cta a {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-ui);
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          color: var(--bg-color);
          background: var(--accent-color);
          border-radius: 999px;
          padding: 11px 20px;
        }

        .article-related {
          margin-top: 56px;
          padding-top: 28px;
          border-top: 1px solid var(--line-color);
        }
        .article-related h2 {
          font-family: var(--font-ui);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin: 0 0 16px;
        }
        .article-related ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
        .article-related a {
          display: block;
          text-decoration: none;
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          border-radius: 12px;
          padding: 16px 18px;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .article-related a:hover {
          border-color: rgba(224, 241, 31, 0.45);
          transform: translateY(-2px);
        }
        .related-cat {
          display: block;
          font-family: var(--font-ui);
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent-color);
          margin-bottom: 6px;
        }
        .related-title {
          display: block;
          font-size: 17px;
          font-weight: 600;
          color: var(--text-main);
          line-height: 1.35;
        }

        @media (max-width: 600px) {
          .article-shell { padding-top: 84px; }
          .article-lead { font-size: 17px; }
          .article-body p { font-size: 16px; }
        }
      `}</style>
    </div>
  );
}
