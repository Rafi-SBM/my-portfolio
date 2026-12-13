'use client';

import { useEffect, useRef, useState } from 'react';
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

const MAX_NAME = 100;
const MAX_EMAIL = 150;
const MAX_MESSAGE = 2000;
const SUBMIT_COOLDOWN_MS = 15_000;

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
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const nameTrim = formData.name.trim();
    const emailTrim = formData.email.trim();
    const msgTrim = formData.message.trim();

    if (nameTrim.length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    } else if (nameTrim.length > MAX_NAME) {
      next.name = `Name must be ${MAX_NAME} characters or fewer.`;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim) || emailTrim.length > MAX_EMAIL) {
      next.email = 'Please enter a valid email address.';
    }

    if (msgTrim.length < 10) {
      next.message = 'Please include a short note (at least 10 characters).';
    } else if (msgTrim.length > MAX_MESSAGE) {
      next.message = `Message must be ${MAX_MESSAGE} characters or fewer.`;
    }
    return next;
  };

  const focusFirstInvalid = (validationErrors: FormErrors) => {
    if (validationErrors.name) {
      nameInputRef.current?.focus();
    } else if (validationErrors.email) {
      emailInputRef.current?.focus();
    } else if (validationErrors.message) {
      messageInputRef.current?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website.trim() !== '') return;

    const now = Date.now();
    if (lastSubmittedAt > 0 && now - lastSubmittedAt < SUBMIT_COOLDOWN_MS) {
      setStatus('error');
      setErrorMessage('Please wait a few seconds before sending another message.');
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle');
      focusFirstInvalid(validationErrors);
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
      setLastSubmittedAt(Date.now());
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

  const errorCount = Object.values(errors).filter(Boolean).length;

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

      <div aria-live="polite" className="visually-hidden">
        {errorCount > 0
          ? `${errorCount} validation ${errorCount === 1 ? 'error' : 'errors'}. ${Object.values(errors)
              .filter(Boolean)
              .join(' ')}`
          : ''}
      </div>

      <div className="form-row-two">
        <div className="form-field">
          <label htmlFor="contact-name" className="form-label">
            Name
          </label>
          <input
            ref={nameInputRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={MAX_NAME}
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
            ref={emailInputRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={MAX_EMAIL}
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
        <div className="form-label-row">
          <label htmlFor="contact-message" className="form-label">
            Message
          </label>
          <span className="form-char-count mono-num">
            {formData.message.length} / {MAX_MESSAGE}
          </span>
        </div>
        <p id="contact-message-hint" className="field-hint">
          Share a problem, collaboration idea, research topic, or engineering role.
        </p>
        <textarea
          ref={messageInputRef}
          id="contact-message"
          name="message"
          rows={5}
          maxLength={MAX_MESSAGE}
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

      <p className="contact-privacy-note">
        Submissions are relayed via EmailJS to {EMAIL_ADDRESS}. No form data is stored on this
        static site.
      </p>

      <div aria-live="polite" className="form-status-region">
        {status === 'success' && (
          <div className="status-banner is-success" role="status">
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>Message sent. I will reply as soon as possible.</span>
          </div>
        )}
        {status === 'error' && (
          <div className="status-banner is-error" role="alert">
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
