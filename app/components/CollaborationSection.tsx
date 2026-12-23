'use client';

import dynamic from 'next/dynamic';
import { ArrowUpRight, Github, Linkedin, Youtube } from 'lucide-react';
import { sound } from './AudioEngine';

const ContactForm = dynamic(() => import('./ContactForm'));

export default function CollaborationSection() {
  return (
    <footer className="edition-contact-section" id="contact" aria-label="Initiate collaboration">
      <div className="section-overline">INITIATE COLLABORATION</div>
      <div className="contact-split-stage">
        <div className="contact-left-col">
          <p className="contact-subhead">Ready to engineer high-impact intelligence?</p>
          <h2 className="contact-main-heading">
            Let’s build
            <br />
            together.
          </h2>

          <a
            className="contact-email-link"
            href="mailto:s.b.m.rafi01@gmail.com"
            onClick={() => sound.click()}
            onMouseEnter={() => sound.hover()}
          >
            <span>s.b.m.rafi01@gmail.com</span>
            <ArrowUpRight className="contact-arrow" />
          </a>

          <div className="contact-links-row">
            <a
              href="https://www.linkedin.com/in/rafi-s-b-m/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              onClick={() => sound.click()}
              onMouseEnter={() => sound.hover()}
            >
              <Linkedin size={15} /> LinkedIn
            </a>
            <a
              href="https://github.com/Rafi-SBM"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              onClick={() => sound.click()}
              onMouseEnter={() => sound.hover()}
            >
              <Github size={15} /> GitHub
            </a>
            <a
              href="https://www.youtube.com/@sbmtech2389"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              onClick={() => sound.click()}
              onMouseEnter={() => sound.hover()}
            >
              <Youtube size={15} /> YouTube
            </a>
          </div>
        </div>

        <div className="contact-right-col">
          <ContactForm />
        </div>
      </div>
    </footer>
  );
}
