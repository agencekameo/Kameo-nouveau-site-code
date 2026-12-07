'use client';

import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import Icon from './Icon';
import { langOf } from '@/lib/i18n';
import { CONTACT } from '@/lib/site';

/* Formulaire de contact (page-contact.php + section « Formulaire de contact » de js/main.js).
   L'envoi passe par la route /api/contact (remplace l'endpoint REST kameo/v1/contact). */

const DEFAULT_ERROR = 'Une erreur s’est produite. Veuillez réessayer.';

/* Version anglaise (/en/) : même envoi, textes en anglais. La route /api/contact répond en français : ses messages
   d'erreur sont traduits ici d'après leur code. */
const EN = {
  name: 'Full name',
  email: 'Email address',
  company: 'Company',
  phone: 'Phone',
  message: 'Your message',
  messagePlaceholder: 'How can we help?',
  success: 'Message sent! We will get back to you within 24 hours.',
  error: 'Something went wrong. Please try again.',
  network: 'Network error. Please check your connection and try again.',
  sending: 'Sending…',
  submit: 'Send message',
};
const EN_FIELDS: Record<string, string> = { nom_prenom: 'full name', email: 'email address', entreprise: 'company', telephone: 'phone', message: 'message' };
function errorEn(json: { code?: string; message?: string }): string {
  const field = json.message?.split(': ').pop()?.trim() ?? '';
  switch (json.code) {
    case 'missing_field':
      return `Required field: ${EN_FIELDS[field] ?? field}.`;
    case 'too_long':
      return `Field too long: ${EN_FIELDS[field] ?? field}.`;
    case 'too_large':
      return 'Your message is too long.';
    case 'invalid_email':
      return 'Invalid email address.';
    case 'message_too_short':
      return 'Your message is too short (10 characters minimum).';
    case 'debit_depasse':
      return `Too many messages sent from this connection. Please try again in an hour, or email us directly at ${CONTACT.email}.`;
    default:
      return EN.error;
  }
}

export default function ContactForm() {
  const en = langOf(usePathname() || '/') === 'en';
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const successRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSuccess(false);
    setError(null);

    // Honeypot : rempli par un robot, on simule un succès silencieux
    const hp = form.elements.namedItem('website') as HTMLInputElement | null;
    if (hp && hp.value.trim() !== '') {
      setSuccess(true);
      return;
    }

    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => (data[k] = String(v)));
    setSending(true);
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        form.reset();
        setSuccess(true);
        requestAnimationFrame(() => successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      } else {
        if (en) setError(errorEn(json || {}));
        else setError(json && json.message ? json.message : DEFAULT_ERROR);
      }
    } catch {
      setError(en ? EN.network : 'Erreur réseau. Vérifie ta connexion et réessaye.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="cform" id="contactForm" noValidate ref={formRef} onSubmit={onSubmit}>
      {/* Honeypot anti-spam */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
        aria-hidden="true"
      />
      {/* Nom / Prénom */}
      <div className="cform__field">
        <label htmlFor="cform-nom" className="cform__label-sr">
          {en ? EN.name : 'Nom / Prénom'}
        </label>
        <span className="cform__field-icon">
          <Icon name="user" />
        </span>
        <input id="cform-nom" className="cform__input" type="text" name="nom_prenom" placeholder={en ? EN.name : 'Nom / Prénom'} autoComplete="name" required />
      </div>
      {/* Adresse mail */}
      <div className="cform__field">
        <label htmlFor="cform-email" className="cform__label-sr">
          {en ? EN.email : 'Adresse mail'}
        </label>
        <span className="cform__field-icon">
          <Icon name="at" />
        </span>
        <input id="cform-email" className="cform__input" type="email" name="email" placeholder={en ? EN.email : 'Adresse mail'} autoComplete="email" required />
      </div>
      {/* Entreprise / Téléphone */}
      <div className="cform__row">
        <div className="cform__field">
          <label htmlFor="cform-entreprise" className="cform__label-sr">
            {en ? EN.company : 'Entreprise'}
          </label>
          <span className="cform__field-icon">
            <Icon name="building" />
          </span>
          <input id="cform-entreprise" className="cform__input" type="text" name="entreprise" placeholder={en ? EN.company : 'Entreprise'} autoComplete="organization" />
        </div>
        <div className="cform__field">
          <label htmlFor="cform-tel" className="cform__label-sr">
            {en ? EN.phone : 'Téléphone'}
          </label>
          <span className="cform__field-icon">
            <Icon name="phone" />
          </span>
          <input id="cform-tel" className="cform__input" type="tel" name="telephone" placeholder={en ? EN.phone : 'Téléphone'} autoComplete="tel" />
        </div>
      </div>
      {/* Message */}
      <div className="cform__field cform__field--ta">
        <label htmlFor="cform-message" className="cform__label-sr">
          {en ? EN.message : 'Votre message'}
        </label>
        <span className="cform__field-icon">
          <Icon name="regular comment-dots" />
        </span>
        <textarea
          id="cform-message"
          className="cform__input cform__textarea"
          name="message"
          placeholder={en ? EN.messagePlaceholder : 'Comment peut-on vous aider ?'}
          rows={5}
          required
        />
      </div>
      {/* Messages succès / erreur */}
      <div id="formSuccess" ref={successRef} style={{ display: success ? 'block' : 'none' }} className="cform__success">
        {en ? EN.success : 'Message envoyé\u00a0! Nous vous répondrons sous 24h.'}
      </div>
      <div id="formError" style={{ display: error ? 'block' : 'none' }} className="cform__error">
        {error || (en ? EN.error : DEFAULT_ERROR)}
      </div>
      {/* Bouton envoyer */}
      <button type="submit" className="cform__submit" disabled={sending} style={sending ? { opacity: 0.75 } : undefined}>
        {sending ? (
          en ? EN.sending : 'Envoi en cours…'
        ) : (
          <>
            {en ? EN.submit + ' ' : 'Envoyer le formulaire '}<Icon name="paper-plane" />
          </>
        )}
      </button>
    </form>
  );
}
