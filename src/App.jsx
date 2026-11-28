import React from 'react';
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

export default function App() {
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
