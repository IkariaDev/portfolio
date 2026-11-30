import React from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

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
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/assets/avatar-280.webp 280w, /assets/avatar-520.webp 520w"
                    sizes="(max-width: 600px) 36vw, 260px"
                  />
                  <img
                    src="/assets/avatar-520.png"
                    srcSet="/assets/avatar-280.png 280w, /assets/avatar-520.png 520w"
                    sizes="(max-width: 600px) 36vw, 260px"
                    alt="Ilias Kapusta – Entwickler und Creator aus Niederösterreich, Österreich"
                    className="avatar-img"
                    width="190"
                    height="190"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </motion.span>

              <span className="hero-title hero-last-name">Kapusta</span>
            </span>
          </h1>
        </motion.div>
      </div>

      {/* Scroll Prompt */}
      <motion.a
        href="#about"
        className="scroll-indicator"
        aria-label="Nach unten scrollen"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
      >
        <div className="scroll-line-wrapper" aria-hidden="true">
          <motion.div
            className="scroll-line"
            animate={reduce ? undefined : { y: [0, 18, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          />
        </div>
        <span className="scroll-text">SCROLL</span>
      </motion.a>

      <style>{`
        .intro-section {
          position: relative;
          min-height: calc(100dvh - 64px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 24px 0 72px;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100%;
          flex: 1;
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
          font-size: clamp(104px, min(28vw, 31dvh), 320px);
          font-weight: 900;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: -0.02em;
          margin: 0;
          user-select: none;
        }

        .avatar-wrapper {
          display: block;
          width: clamp(140px, min(36vw, 25dvh), 260px);
          height: clamp(140px, min(36vw, 25dvh), 260px);
          margin: clamp(-34px, -3.5vw, -16px) 0;
          z-index: 2;
          mix-blend-mode: lighten;
          mask-image: radial-gradient(circle at center, rgba(0, 0, 0, 1) 55%, rgba(0, 0, 0, 0) 88%);
          -webkit-mask-image: radial-gradient(circle at center, rgba(0, 0, 0, 1) 55%, rgba(0, 0, 0, 0) 88%);
        }

        .avatar-wrapper picture {
          display: block;
          width: 100%;
          height: 100%;
        }

        .avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .scroll-line-wrapper {
          width: 2px;
          height: 34px;
          background: rgba(240, 240, 240, 0.16);
          border-radius: 2px;
          overflow: hidden;
          position: relative;
        }

        .scroll-line {
          width: 100%;
          height: 14px;
          background: var(--accent-color);
          border-radius: 2px;
        }

        .scroll-text {
          font-size: 11px;
          font-family: var(--font-ui);
          letter-spacing: 0.22em;
          color: var(--text-muted);
          font-weight: 600;
        }

        @media (max-width: 600px) {
          .intro-section {
            min-height: calc(100dvh - 64px);
            padding: 16px 0 64px;
          }
          .avatar-wrapper {
            margin: -14px 0;
          }
          .scroll-indicator {
            bottom: 18px;
          }
        }
      `}</style>
    </section>
  );
}
