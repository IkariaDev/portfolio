import React from 'react';
import SectionHeader from './SectionHeader';

const quickFacts = [
  { label: 'Name', value: 'Ilias Kapusta (Alias: IkariaDev)' },
  { label: 'Standort', value: 'Kirchstetten / Niederösterreich, Österreich' },
  { label: 'Rolle', value: 'Schüler, Web- & App-Entwickler, Content Creator' },
  { label: 'Ausbildung', value: 'BG/BRG St. Pölten (Josefstraße) – NAWI-Oberstufe' },
  { label: 'Schwerpunkte', value: 'React, Docker, Linux-Hosting, Cloudflare, UI/UX, Video' },
  { label: 'Kontakt', value: 'contact@ikaria.dev' }
];

const faqs = [
  {
    question: 'Wer ist Ilias Kapusta?',
    answer:
      'Ilias Kapusta (online auch bekannt als IkariaDev) ist ein Schüler, Web- und App-Entwickler, Server-Administrator und Content Creator aus Niederösterreich, Österreich.'
  },
  {
    question: 'Welche Projekte entwickelt Ilias Kapusta?',
    answer:
      'Zu seinen bekanntesten Projekten zählen die KI-gestützte Koch- und Rezeptplattform Cookary (cookary.ikaria.dev), die eigene Linux- und Docker-Hosting-Plattform Hosting.ikaria.dev sowie der YouTube-Kanal Ikaria Games (@ikariagames).'
  },
  {
    question: 'Woher kommt Ilias Kapusta und welche Ausbildung macht er?',
    answer:
      'Ilias Kapusta lebt in Niederösterreich (Kirchstetten) und besucht nach der Volksschule Kirchstetten und der MINT-Unterstufe nun den NAWI-Zweig der Oberstufe am BG/BRG St. Pölten (Josefstraße).'
  },
  {
    question: 'Wie kann man Ilias Kapusta kontaktieren?',
    answer:
      'Ilias Kapusta ist direkt über das Kontaktformular auf ilias.ikaria.dev, per E-Mail an contact@ikaria.dev sowie über GitHub (github.com/IkariaDev) erreichbar.'
  }
];

export default function QuickFactsFAQ() {
  return (
    <section className="faq-section" id="faq" aria-label="Steckbrief und häufige Fragen zu Ilias Kapusta">
      <SectionHeader title="Steckbrief & FAQ" />

      <div className="faq-grid">
        <div className="facts-card">
          <h3 className="facts-heading">Kurzprofil</h3>
          <dl className="facts-list">
            {quickFacts.map((item) => (
              <div key={item.label} className="fact-row">
                <dt className="fact-label">{item.label}</dt>
                <dd className="fact-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <article key={faq.question} className="faq-item">
              <h3 className="faq-question">{faq.question}</h3>
              <p className="faq-answer">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .faq-section {
          width: 100%;
        }

        .faq-grid {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 32px;
          align-items: start;
        }

        .facts-card {
          background-color: var(--card-bg);
          border: 1px solid var(--card-border);
          border-radius: 16px;
          padding: 24px;
        }

        .facts-heading {
          font-family: var(--font-heading);
          font-size: 24px;
          font-weight: 700;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 0.03em;
          margin-bottom: 16px;
        }

        .facts-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .fact-row {
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--line-color);
        }

        .fact-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .fact-label {
          font-size: 12px;
          font-family: var(--font-ui);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-yellow);
          font-weight: 600;
        }

        .fact-value {
          font-size: 15px;
          color: var(--text-main);
          line-height: 1.5;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background-color: var(--card-bg);
          border: 1px solid var(--card-border);
          border-radius: 14px;
          padding: 20px 22px;
        }

        .faq-question {
          font-size: 17px;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 8px;
        }

        .faq-answer {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.65;
        }

        @media (max-width: 768px) {
          .faq-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
      `}</style>
    </section>
  );
}
