import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import SectionHeader from './SectionHeader';

const projects = [
  {
    id: 'cookary',
    category: 'KI & Web-App',
    title: 'Cookary',
    description:
      'KI-gestützte Rezept- und Kochplattform: intelligente Wochenplanung, automatische Einkaufslisten und Preisvergleich für den Wocheneinkauf. Rezepte, Budget und Planer greifen ineinander, die Android-App ist per Code mit dem eigenen Backend gekoppelt.',
    highlights: ['Wochenplanung mit KI-Unterstützung', 'Einkaufslisten aus Rezepten, mit Preisen', 'Android-App + eigenes Backend (PocketBase)'],
    tags: ['React', 'KI', 'PocketBase', 'Android'],
    image: '/media/cookary-2.png',
    imageWebp: '/media/cookary-2.webp',
    link: 'https://cookary.ikaria.dev',
    buttonText: 'Website ansehen',
    alt: 'Cookary – Logo der KI-Rezept- und Kochplattform'
  },
  {
    id: 'ikaria_os',
    category: 'Eigenentwicklung & Homelab',
    title: 'Ikaria OS',
    description:
      'Selbst gebaute Live-Startseite für das Homelab: Tagesübersicht, Mails, To-dos, Notizen und der Zustand aller Dienste in einem Dashboard. Hono-API, React mit TypeScript, dazu eine Android-App, die per Code gekoppelt wird – bewusst nur im Heimnetz.',
    highlights: ['Eine Seite für Tag, Mail, Aufgaben und Dienste-Status', 'Hono-API + React/TypeScript, JSON-Speicher', 'Android-App mit Gerätekopplung per Code'],
    tags: ['React', 'TypeScript', 'Hono', 'Proxmox', 'Expo'],
    image: '/media/ikaria_os.png',
    imageWebp: '/media/ikaria_os.webp',
    link: null,
    buttonText: null,
    detail: '/projekte/ikaria-os',
    alt: 'Ikaria OS – Cover der selbst gebauten Live-Startseite mit Kachel-Layout'
  },
  {
    id: 'chemical',
    category: 'TV & Wissenschaft',
    title: 'Chemical Intelligence',
    description:
      'Mit dem Team des BG/BRG St. Pölten bei „Chemical Intelligence: Das School Battle“ auf PULS 4 und JOYN: Lavalampe ohne Strom, Slime in zwei Minuten, Quizfragen – und für jeden Punkt Geld für ein Schulprojekt.',
    highlights: ['Erste Folge gegen das BRG Kepler (Graz)', 'Moderation Julia Winkler, PULS 4 & JOYN', '50 Euro pro Punkt für ein Schulprojekt'],
    tags: ['TV', 'Chemie', 'PULS 4', 'MINT'],
    image: '/media/chemical.jpg',
    imageWebp: '/media/chemical.webp',
    link: 'https://www.prosiebensat1puls4.com/n/261030-ci-schoolbattle-f1-puls4-joyn/',
    buttonText: 'Zur Sendung',
    detail: '/projekte/chemical-intelligence',
    alt: 'Team des BG/BRG St. Pölten im Chemiesaal mit Molekülmodell vor der Tafel'
  },
  {
    id: 'ikaria_games',
    category: 'Content Creation & Video',
    title: 'Ikaria Games',
    description:
      'Eigenständig aufgebauter YouTube-Kanal mit über 930 Abonnenten und mehr als 158.000 Gesamtaufrufen. Das Projekt umfasst Konzeption, Videoschnitt mit DaVinci Resolve und OBS Studio, Thumbnail-Gestaltung sowie Social-Media-Analysen.',
    highlights: ['930+ Abonnenten & 158.000+ Views', 'Videoschnitt mit DaVinci Resolve & OBS Studio', 'Thumbnail-Design & Reichweitenanalyse'],
    tags: ['YouTube', 'DaVinci Resolve', 'OBS Studio', 'Canva'],
    image: '/media/ikaria_games.png',
    imageWebp: '/media/ikaria_games.webp',
    link: null,
    buttonText: null,
    clientOnly: true,
    alt: 'Ikaria Games – Logo des YouTube-Kanals'
  },
  {
    id: 'tmk',
    category: 'Musik & Regionales Engagement',
    title: 'TMK Kirchstetten',
    description:
      'Aktives musikalisches Engagement bei der Trachtenmusikkapelle Kirchstetten in Niederösterreich nach bestandenem bronzenen Leistungsabzeichen mit Auszeichnung. Verbindet regionale Verbundenheit mit Teamgeist bei musikalischen Auftritten und Konzerten.',
    highlights: ['Bronzenes Leistungsabzeichen mit Auszeichnung', 'Regelmäßige Konzerte & Vereinsproben', 'Aktives Engagement in Niederösterreich'],
    tags: ['Blasmusik', 'Niederösterreich', 'Verein', 'Leistungsabzeichen'],
    image: '/media/tmk.png',
    imageWebp: '/media/tmk.webp',
    link: 'https://tmk.kirchstetten.org/',
    buttonText: 'Website ansehen',
    imagePosition: 'center 15%',
    alt: 'TMK Kirchstetten – Trachtenmusikkapelle Kirchstetten in Niederösterreich mit Ilias Kapusta'
  }
];

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const reduce = useReducedMotion();
  // Karte fuer den YouTube-Kanal erst nach der Hydration rendern: im
  // vorgerenderten HTML steht sie damit nicht, einfache Scraper ohne JS
  // sehen sie nicht (Googlebot rendert JS und sieht sie weiterhin).
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const visibleProjects = projects.filter((p) => !p.clientOnly || hydrated);

  return (
    <section className="projects-section" id="projects" aria-label="Portfolio und Projekte">
      <SectionHeader title="Portfolio & Projekte" />

      <div className="projects-grid">
        {visibleProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            className="project-card"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.23, 1, 0.32, 1] }}
          >
            <motion.div
              className="project-image-container"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: 'easeOut' }}
            >
              <picture>
                <source type="image/webp" srcSet={project.imageWebp} />
                <img
                  src={project.image}
                  alt={project.alt}
                  className="project-image"
                  loading="lazy"
                  decoding="async"
                  style={project.imagePosition ? { objectPosition: project.imagePosition } : {}}
                />
              </picture>
              <div className="project-category-badge">{project.category}</div>
            </motion.div>

            <div className="project-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tags" aria-label="Eingesetzte Technologien und Schwerpunkte">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-footer">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn"
                    aria-label={`${project.title} öffnen (externer Link)`}
                  >
                    <span>{project.buttonText}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  className="project-detail-btn"
                  onClick={() => setSelected(project)}
                  aria-label={`Details zu ${project.title} anzeigen`}
                >
                  <Maximize2 size={15} aria-hidden="true" />
                  <span>Details</span>
                </button>

                {project.detail && (
                  <Link className="project-read-link" to={project.detail}>
                    Ausführlich lesen
                  </Link>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal-backdrop"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              className="project-modal-card"
              initial={reduce ? false : { opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelected(null)}
                aria-label="Detailansicht schließen"
              >
                <X size={18} aria-hidden="true" />
              </button>

              <picture>
                <source type="image/webp" srcSet={selected.imageWebp} />
                <img
                  src={selected.image}
                  alt={selected.alt}
                  className="project-modal-img"
                  decoding="async"
                  style={selected.imagePosition ? { objectPosition: selected.imagePosition } : {}}
                />
              </picture>

              <div className="project-modal-body">
                <span className="project-modal-cat">{selected.category}</span>
                <h3 className="project-modal-title">{selected.title}</h3>
                <p className="project-modal-desc">{selected.description}</p>

                <ul className="project-modal-highlights">
                  {selected.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {selected.link && (
                  <a
                    href={selected.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn"
                  >
                    <span>{selected.buttonText}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                )}

                {selected.detail && (
                  <Link className="project-modal-read" to={selected.detail} onClick={() => setSelected(null)}>
                    Hintergrund & Technik im Detail
                  </Link>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .projects-section {
          width: 100%;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
        }

        .project-card {
          border-radius: 20px;
          overflow: hidden;
          background-color: var(--card-bg);
          border: 1px solid var(--card-border);
          display: flex;
          flex-direction: column;
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
        }

        .project-card:hover {
          border-color: rgba(224, 241, 31, 0.45);
          transform: translateY(-4px);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45), 0 0 24px rgba(224, 241, 31, 0.08);
        }

        .project-read-link {
          font-family: var(--font-ui);
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          text-decoration: none;
          border-bottom: 1px solid rgba(240, 240, 240, 0.25);
          padding-bottom: 2px;
          transition: color 0.2s ease, border-color 0.2s ease;
        }

        .project-read-link:hover {
          color: var(--accent-color);
          border-color: var(--accent-color);
        }

        .project-modal-read {
          display: inline-block;
          margin-top: 14px;
          font-family: var(--font-ui);
          font-size: 13px;
          font-weight: 600;
          color: var(--accent-color);
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .project-image-container {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background-color: #0c0c0c;
        }

        /* <picture> muss die Box fuellen, sonst kollabiert das Bild */
        .project-image-container picture,
        .project-modal-media picture {
          display: block;
          width: 100%;
          height: 100%;
        }

        .project-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .project-card:hover .project-image {
          transform: scale(1.04);
        }

        .project-category-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(18, 18, 18, 0.85);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: var(--accent-yellow);
          font-family: var(--font-ui);
          font-size: 12px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 20px;
        }

        .project-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          gap: 14px;
          text-align: left;
        }

        .project-title {
          font-family: var(--font-body);
          font-size: clamp(22px, 2vw, 26px);
          font-weight: 700;
          color: #ffffff;
          margin: 0;
        }

        .project-description {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
          flex-grow: 1;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .project-tag {
          font-size: 12px;
          font-family: var(--font-ui);
          color: #d0d0d0;
          background-color: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 4px 10px;
          border-radius: 6px;
        }

        .project-footer {
          margin-top: 8px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .project-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #1f1f1f;
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #ffffff;
          font-family: var(--font-ui);
          font-weight: 600;
          font-size: 14px;
          padding: 9px 18px;
          border-radius: 999px;
          transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
          white-space: nowrap;
        }

        .project-btn:hover {
          background-color: var(--accent-color);
          border-color: var(--accent-color);
          color: #121212;
        }

        .project-btn:active,
        .project-detail-btn:active {
          transform: scale(0.97);
        }

        .project-detail-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 14px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: transparent;
          color: var(--text-muted);
          font-family: var(--font-ui);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.18s ease, border-color 0.18s ease;
        }

        .project-detail-btn:hover {
          color: var(--accent-color);
          border-color: rgba(224, 241, 31, 0.4);
        }

        .project-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 90;
          background: rgba(0, 0, 0, 0.72);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .project-modal-card {
          position: relative;
          width: 100%;
          max-width: 600px;
          border-radius: 24px;
          background: #161616;
          border: 1px solid rgba(255, 255, 255, 0.14);
          overflow: hidden;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
        }

        .project-modal-close {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 36px;
          height: 36px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(18, 18, 18, 0.85);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 2;
        }

        .project-modal-img {
          width: 100%;
          aspect-ratio: 16 / 9;
          object-fit: cover;
          display: block;
        }

        .project-modal-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .project-modal-cat {
          font-family: var(--font-ui);
          font-size: 12px;
          font-weight: 600;
          color: var(--accent-yellow);
          text-transform: uppercase;
        }

        .project-modal-title {
          font-size: 26px;
          font-weight: 800;
          color: #ffffff;
        }

        .project-modal-desc {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .project-modal-highlights {
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 14px;
          color: var(--text-main);
          margin-bottom: 6px;
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .project-body {
            padding: 20px;
          }
        }
      `}</style>
    </section>
  );
}
