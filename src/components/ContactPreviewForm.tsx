'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SITE } from '@/data/site';

type PreferredMethod = 'phone' | 'email';

export function ContactPreviewForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [preferredMethod, setPreferredMethod] = useState<PreferredMethod>('phone');
  const [submittedPreview, setSubmittedPreview] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');

  // Sync aria-invalid and dynamic aria-describedby with :user-invalid (Modern Web Guidance)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length > 0) {
        el.setAttribute('aria-describedby', ids.join(' '));
      } else {
        el.removeAttribute('aria-describedby');
      }
    };

    const syncAria = (el: Element, announce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
      let isInvalid = false;
      try {
        isInvalid = el.matches(':user-invalid');
      } catch {
        isInvalid = el.classList.contains('user-invalid-fallback');
      }

      if (isInvalid) {
        if (announce && !announced.has(el) && el.dataset.error) {
          const errorEl = document.getElementById(el.dataset.error);
          if (errorEl) {
            const labelEl = el.labels?.[0];
            const labelText = labelEl ? `${labelEl.textContent?.trim()}: ` : '';
            clearTimeout(timer);
            setLiveMessage('');
            timer = setTimeout(() => {
              setLiveMessage(`${labelText}${errorEl.textContent?.trim() ?? ''}`);
            }, 400);
          }
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form.querySelectorAll('input, textarea').forEach((el) => syncAria(el));

    const onBlur = (e: Event) => syncAria(e.target as Element, true);
    const onInput = (e: Event) => {
      const target = e.target as Element;
      if (target.hasAttribute('aria-invalid')) {
        syncAria(target);
      }
    };
    const onChange = (e: Event) => syncAria(e.target as Element, true);
    const onInvalid = (e: Event) => {
      const target = e.target as Element;
      announced.add(target);
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        target.classList.add('user-invalid-fallback');
      }
      syncAria(target);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      clearTimeout(timer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, [preferredMethod]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      setLiveMessage('Please check the highlighted fields before continuing.');
      return;
    }

    setSubmittedPreview(true);
    setLiveMessage(
      'Preview mode active. No enquiry was sent. Please call 0423 390 134 or email contact@evolvingmindz.com.'
    );
  };

  return (
    <div className="contact-form">
      <div className="visually-hidden" aria-live="polite">
        {liveMessage}
      </div>

      <div className="callout callout-warn" style={{ marginBlockStart: 0 }}>
        <p>
          <strong>Preview form only:</strong> No data leaves your browser. To make a real enquiry,
          please call <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or email{' '}
          <a href={SITE.emailHref}>{SITE.email}</a>.
        </p>
      </div>

      <p className="muted" style={{ fontSize: '0.96rem' }}>
        Please share only what we need to contact you. Leave out clinical histories and sensitive
        documents. This form is not monitored for emergencies.
      </p>

      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="enquiry-name">Full name (required)</label>
          <span id="enquiry-name-hint" className="hint">
            First name and last name, or the name you prefer to use.
          </span>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-describedby="enquiry-name-hint"
            data-error="enquiry-name-error"
          />
          <div id="enquiry-name-error" className="error-msg">
            Error: Enter your name so we know who to ask for.
          </div>
        </div>

        <div className="field">
          <fieldset>
            <legend>Preferred contact method</legend>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="preferredMethod"
                  value="phone"
                  checked={preferredMethod === 'phone'}
                  onChange={() => setPreferredMethod('phone')}
                />
                <span>Phone call</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="preferredMethod"
                  value="email"
                  checked={preferredMethod === 'email'}
                  onChange={() => setPreferredMethod('email')}
                />
                <span>Email</span>
              </label>
            </div>
          </fieldset>
        </div>

        <div className="field">
          <label htmlFor="enquiry-phone">
            Telephone number {preferredMethod === 'phone' ? '(required)' : '(optional)'}
          </label>
          <span id="enquiry-phone-hint" className="hint">
            Format: Australian mobile or landline, e.g. 0412 345 678.
          </span>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required={preferredMethod === 'phone'}
            autoComplete="tel"
            pattern="[0-9+\s()-]{8,}"
            aria-describedby="enquiry-phone-hint"
            data-error="enquiry-phone-error"
          />
          <div id="enquiry-phone-error" className="error-msg">
            Error: Enter a valid telephone number (at least 8 digits).
          </div>
        </div>

        <div className="field">
          <label htmlFor="enquiry-email">
            Email address {preferredMethod === 'email' ? '(required)' : '(optional)'}
          </label>
          <span id="enquiry-email-hint" className="hint">
            Format: you@example.com
          </span>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required={preferredMethod === 'email'}
            autoComplete="email"
            aria-describedby="enquiry-email-hint"
            data-error="enquiry-email-error"
          />
          <div id="enquiry-email-error" className="error-msg">
            Error: Enter an email address in the format you@example.com.
          </div>
        </div>

        <div className="field">
          <label htmlFor="enquiry-message">Short message (optional)</label>
          <span id="enquiry-message-hint" className="hint">
            General enquiry only — such as preferred days or English/Sinhala preference. Do not
            include medical history or sensitive details.
          </span>
          <textarea
            id="enquiry-message"
            name="message"
            maxLength={600}
            aria-describedby="enquiry-message-hint"
          />
        </div>

        <div className="field">
          <label className="checkbox-option" htmlFor="enquiry-consent">
            <input
              id="enquiry-consent"
              name="consent"
              type="checkbox"
              required
              data-error="enquiry-consent-error"
            />
            <span>
              I agree to be contacted regarding this general enquiry (required).
            </span>
          </label>
          <div id="enquiry-consent-error" className="error-msg">
            Error: Tick the box to confirm consent before continuing.
          </div>
        </div>

        <button type="submit" className="button button-primary">
          Preview enquiry check
        </button>

        {submittedPreview ? (
          <div className="form-status" role="status">
            <p>
              <strong>Preview mode — nothing was sent.</strong> All form checks passed, and this
              static preview does not transmit or store your details.
            </p>
            <p>
              To reach Dr Bandaranayake directly, please call{' '}
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or email{' '}
              <a href={SITE.emailHref}>{SITE.email}</a>.
            </p>
          </div>
        ) : null}
      </form>
    </div>
  );
}
