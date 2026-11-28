import React from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export default function Intro() {
  const reduce = useReducedMotion();
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springRotX = useSpring(rotX, { stiffness: 160, damping: 18 });
  const springRotY = useSpring(rotY, { stiffness: 160, damping: 18 });

  const handleMove = (e) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rotX.set(-ny * 10);
    rotY.set(nx * 10);
  };

  const handleLeave = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <section
      className="intro-section"
      aria-label="Einführung"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="hero-content">
        <motion.div
          className="hero-wrapper"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="hero-h1">
            <span className="hero-name-container">
              <span className="hero-title hero-first-name">Ilias</span>

              <motion.span
                className="avatar-wrapper"
                style={
                  reduce
                    ? undefined
                    : { rotateX: springRotX, rotateY: springRotY, transformPerspective: 800 }
                }
                initial={reduce ? false : { scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              >
                <img
                  src="/assets/avatar.png"
                  alt="Ilias Kapusta – Entwickler und Creator aus Niederösterreich, Österreich"
                  className="avatar-img"
                  width="190"
                  height="190"
                />
              </motion.span>

              <span className="hero-title hero-last-name">Kapusta</span>
            </span>

            <span className="hero-subtitle-badge">
              Portfolio aus Niederösterreich, Österreich
            </span>
          </h1>
        </motion.div>

        <motion.p
          className="intro-subtitle"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Ich bin Ilias Kapusta, Schüler, Entwickler und Creator aus Niederösterreich in Österreich. In meinem Portfolio zeige ich Web-, App-, Hosting- und Medienprojekte, die ich selbst entwickle und betreibe.
        </motion.p>

        <motion.div
          className="hero-cta-row"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
        >
          <a href="#projects" className="hero-btn-primary">
            <span>Projekte ansehen</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href="https://github.com/IkariaDev" target="_blank" rel="noopener noreferrer" className="hero-btn-ghost">
            GitHub (@IkariaDev)
          </a>
        </motion.div>
      </div>

      <style>{`
        .intro-section {
          min-height: calc(100dvh - 140px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding-top: 24px;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          gap: 24px;
        }

        .hero-wrapper {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .hero-h1 {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          margin: 0;
          padding: 0;
          font-weight: normal;
        }

        .hero-name-container {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          line-height: 0.82;
          width: 100%;
        }

        .hero-title {
          font-family: var(--font-heading);
          font-size: clamp(64px, 16vw, 220px);
          font-weight: 900;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: -0.02em;
          margin: 0;
          user-select: none;
        }

        .hero-subtitle-badge {
          display: inline-block;
          font-family: var(--font-body);
          font-size: clamp(13px, 1.8vw, 18px);
          font-weight: 600;
          color: var(--accent-yellow);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-top: 18px;
        }

        .avatar-wrapper {
          display: block;
          width: clamp(110px, 14vw, 180px);
          height: clamp(110px, 14vw, 180px);
          margin: -22px 0;
          z-index: 2;
          mix-blend-mode: lighten;
          mask-image: radial-gradient(circle at center, rgba(0, 0, 0, 1) 55%, rgba(0, 0, 0, 0) 88%);
          -webkit-mask-image: radial-gradient(circle at center, rgba(0, 0, 0, 1) 55%, rgba(0, 0, 0, 0) 88%);
        }

        .avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .intro-subtitle {
          font-size: clamp(16px, 2vw, 20px);
          color: var(--text-main);
          max-width: 58ch;
          line-height: 1.6;
          padding: 0 16px;
        }

        .hero-cta-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 12px;
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 999px;
          background-color: var(--accent-color);
          color: #121212;
          font-family: var(--font-ui);
          font-size: 14px;
          font-weight: 700;
          white-space: nowrap;
          transition: transform 0.16s ease, box-shadow 0.2s ease;
        }

        .hero-btn-primary:hover {
          box-shadow: 0 8px 28px rgba(224, 241, 31, 0.35);
        }

        .hero-btn-primary:active {
          transform: scale(0.97);
        }

        .hero-btn-ghost {
          display: inline-flex;
          align-items: center;
          padding: 12px 22px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-main);
          font-family: var(--font-ui);
          font-size: 14px;
          font-weight: 600;
          white-space: nowrap;
          transition: border-color 0.2s ease, color 0.2s ease;
        }

        .hero-btn-ghost:hover {
          border-color: var(--accent-color);
          color: var(--accent-color);
        }

        @media (max-width: 600px) {
          .intro-section {
            min-height: auto;
            padding-top: 20px;
          }
          .avatar-wrapper {
            margin: -14px 0;
          }
        }
      `}</style>
    </section>
  );
}
