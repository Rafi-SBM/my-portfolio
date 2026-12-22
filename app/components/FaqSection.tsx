'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { sound } from './AudioEngine';

interface FaqItem {
  id: string;
  question: string;
  renderAnswer: () => React.ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-a-1',
    question: 'What are you working on right now?',
    renderAnswer: () => (
      <p>
        I&apos;m the Founding AI Engineer at <strong>Jaithraya</strong>. Day to day, I build and run our distributed PostgreSQL, Redis, and BullMQ pipelines - handling job discovery across 12 ATS platforms, eligibility filtering, and concurrent LLM resume synthesis.
      </p>
    )
  },
  {
    id: 'faq-a-2',
    question: 'Why digital immortality and connectomics?',
    renderAnswer: () => (
      <p>
        I want to build tools that preserve lived memory with honesty and care, without pretending software equals consciousness. Right now my research focus is keeping circuit analysis on versioned connectomes (FlyWire, H01, MICrONS) reproducible and self-healing as proofreading evolves.
      </p>
    )
  },
  {
    id: 'faq-a-3',
    question: 'Which projects represent your engineering work best?',
    renderAnswer: () => (
      <p>
        Outside Jaithraya, I built <strong>PraKul</strong> end-to-end as the sole engineer, led the 5-agent NASA Space Apps prototype <strong>Project Chimera</strong>, created <strong>Know Your Parents</strong> as an offline family archive with zero cloud keys, and shipped the live speech-to-poll platform at <strong>IIT Ropar</strong>.
      </p>
    )
  },
  {
    id: 'faq-a-4',
    question: 'What is your background and engineering mindset?',
    renderAnswer: () => (
      <p>
        Mostly <em>Kaizen</em> - steady, incremental improvements across code, latency, and cost. That habit carried me through shipping Shopify PDPs, <strong>Vaidyam</strong>, and an Ayurvedic Agentic RAG at <strong>Kerala Ayurveda Ltd.</strong>, finishing my B.Tech CSE at VVIT (8.97 CGPA), and studying Japanese.
      </p>
    )
  },
  {
    id: 'faq-a-5',
    question: 'Where can I reach you or look through your work?',
    renderAnswer: () => (
      <p>
        Email me directly at{' '}
        <a href="mailto:s.b.m.rafi01@gmail.com" className="inline-cyan-link">
          s.b.m.rafi01@gmail.com
        </a>
        , check my code on{' '}
        <a
          href="https://github.com/Rafi-SBM"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-cyan-link"
        >
          GitHub
        </a>
        , connect on{' '}
        <a
          href="https://www.linkedin.com/in/rafi-s-b-m/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-cyan-link"
        >
          LinkedIn
        </a>
        , or watch demos on{' '}
        <a
          href="https://www.youtube.com/@sbmtech2389"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-cyan-link"
        >
          YouTube (@sbmtech2389)
        </a>
        . Or{' '}
        <a href="#contact" className="inline-cyan-link">
          contact via below form
        </a>
        .
      </p>
    )
  }
];

export default function FaqSection() {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="edition-faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="faq-jaithraya-grid">
        <motion.header
          className="faq-sticky-head"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="section-overline">FAQ</div>
          <h2 id="faq-heading" className="faq-title">
            Quick questions,
            <br />
            straight answers.
          </h2>
        </motion.header>

        <div className="faq-accordion-list">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            const qId = `faq-q-${i + 1}`;
            return (
              <motion.div
                key={item.id}
                className="faq-accordion-item"
                data-open={isOpen ? 'true' : 'false'}
                initial={prefersReducedMotion ? false : { opacity: 1, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.36, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }
                }
              >
                <h3 className="faq-item-heading">
                  <button
                    id={qId}
                    type="button"
                    className="faq-question-btn"
                    aria-expanded={isOpen}
                    aria-controls={item.id}
                    onClick={() => {
                      sound.click();
                      setOpenIndex(isOpen ? null : i);
                    }}
                  >
                    <span>{item.question}</span>
                  </button>
                </h3>
                <div
                  id={item.id}
                  role="region"
                  aria-labelledby={qId}
                  aria-hidden={!isOpen}
                  className="faq-panel"
                >
                  <div className="faq-panel-inner">
                    <div className="faq-answer">{item.renderAnswer()}</div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
