import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Intro from './components/Intro';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Languages from './components/Languages';
import QuickFactsFAQ from './components/QuickFactsFAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Article from './components/Article';
import { pages } from './content/pages';

function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (pathname === '/') return;
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Home() {
  return (
    <div className="portfolio-app" id="top">
      <Navbar />
      <div className="page-content-wrapper">
        <main className="main-container">
          <Intro />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Languages />
          <QuickFactsFAQ />
          <Contact />
        </main>
      </div>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div className="portfolio-app" id="top">
      <Navbar />
      <div className="page-content-wrapper">
        <main className="main-container">
          <section style={{ padding: '160px 0 120px', textAlign: 'center' }}>
            <p
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: '12px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '16px'
              }}
            >
              404
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(40px, 8vw, 96px)',
                fontWeight: 900,
                textTransform: 'uppercase',
                lineHeight: 0.95,
                margin: '0 0 20px'
              }}
            >
              Seite nicht gefunden
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '28px' }}>
              Diese Adresse gibt es nicht (mehr).
            </p>
            <a
              href="/"
              style={{
                display: 'inline-block',
                background: 'var(--accent-color)',
                color: 'var(--bg-color)',
                borderRadius: '999px',
                padding: '12px 24px',
                fontFamily: 'var(--font-ui)',
                fontWeight: 700,
                fontSize: '14px'
              }}
            >
              Zur Startseite
            </a>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  useSmoothScroll();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {pages.map((page) => (
          <Route key={page.path} path={page.path} element={<Article page={page} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
