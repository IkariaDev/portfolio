import React from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';

const eduItems = [
  {
    school: 'BG/BRG St. Pölten (Josefstraße)',
    subtitle: 'NAWI-Zweig Oberstufe',
    years: '2025 – Jetzt'
  },
  {
    school: 'BG/BRG St. Pölten (Josefstraße)',
    subtitle: 'NAWI-Zweig Unterstufe mit MINT-Schwerpunkt',
    years: '2021 – 2025'
  }
];

export default function Education() {
  return (
    <section className="education-section" id="education" aria-label="Schulischer Bildungsweg">
      <SectionHeader title="Ausbildung" />

      <div className="education-grid">
        {eduItems.map((item, idx) => (
          <motion.div
            key={idx}
            className="education-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <h3 className="school-title">{item.school}</h3>
            <p className="school-subtitle">{item.subtitle}</p>
            <p className="school-years">{item.years}</p>
          </motion.div>
        ))}
      </div>

      <style>{`
        .education-section {
          width: 100%;
        }

        .education-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
        }

        .education-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 22px;
          border-radius: 16px;
          background-color: var(--card-bg);
          border: 1px solid var(--card-border);
        }

        .school-title {
          font-size: 20px;
          font-weight: 600;
          color: var(--text-main);
        }

        .school-subtitle {
          font-size: 16px;
          color: var(--text-muted);
          font-weight: 500;
        }

        .school-years {
          font-size: 15px;
          color: var(--accent-yellow);
          font-weight: 600;
          margin-top: 4px;
        }

        @media (max-width: 768px) {
          .education-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
      `}</style>
    </section>
  );
}
