'use client';

import { usePathname } from 'next/navigation';
import { openConsentSettings } from '@/lib/consent';
import { langOf } from '@/lib/i18n';

/* Lien « Gestion des cookies » des pieds de page : rouvre le bandeau de consentement (en anglais sur /en/). */
export default function CookieSettingsLink({ className }: { className?: string }) {
  const en = langOf(usePathname() || '/') === 'en';
  return (
    <button type="button" className={['ckb-settings', className].filter(Boolean).join(' ')} onClick={openConsentSettings}>
      {en ? 'Manage cookies' : 'Gestion des cookies'}
    </button>
  );
}
