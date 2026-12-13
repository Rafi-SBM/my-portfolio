'use client';

import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { EMAIL_ADDRESS } from '../data';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAILJS_SERVICE_ID = 'service_4c7oyv1';
const EMAILJS_TEMPLATE_ID = 'template_etibhz8';
const EMAILJS_PUBLIC_KEY = 'EfVzb_vj_Gl41lalV';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (formData.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      next.message = 'Please include a short note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website.trim() !== '') return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle');
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          message: formData.message.trim(),
          to_name: 'Rafi',
          reply_to: formData.email.trim(),
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setFormData({ name: '', email: '', message: '', website: '' });
      setErrors({});
    } catch (err: unknown) {
      let msg = 'Could not send message through the automated relay.';
      if (typeof err === 'object' && err !== null) {
        const eObj = err as { text?: string; message?: string };
        if (eObj.text) msg = eObj.text;
        else if (eObj.message) msg = eObj.message;
      }
      setErrorMessage(msg);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="honeypot-field" aria-hidden="true">
        <label htmlFor="contact-website">Leave blank</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      <div className="form-row-two">
        <div className="form-field">
          <label htmlFor="contact-name" className="form-label">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your name"
            className="form-control"
          />
          {errors.name && (
            <p id="contact-name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email" className="form-label">
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@domain.com"
            className="form-control"
          />
          {errors.email && (
            <p id="contact-email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message" className="form-label">
          Message
        </label>
        <p id="contact-message-hint" className="field-hint">
          Share a problem, collaboration idea, research topic, or engineering role.
        </p>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? 'contact-message-hint contact-message-error' : 'contact-message-hint'
          }
          placeholder="Write your note here"
          className="form-control form-textarea"
        />
        {errors.message && (
          <p id="contact-message-error" className="field-error">
            {errors.message}
          </p>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary">
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="spin" aria-hidden="true" />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <Send size={15} aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>

        <a href={mailtoHref} className="btn btn-ghost">
          <Mail size={15} aria-hidden="true" />
          <span>Open in Email App</span>
        </a>
      </div>

      <div aria-live="polite" className="form-status-region">
        {status === 'success' && (
          <div className="status-banner is-success">
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>Message sent. I will reply as soon as possible.</span>
          </div>
        )}
        {status === 'error' && (
          <div className="status-banner is-error">
            <AlertCircle size={16} aria-hidden="true" />
            <div>
              <p>{errorMessage}</p>
              <a href={mailtoHref} className="status-fallback-link">
                Send directly via email client instead
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
