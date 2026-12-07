import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteEffects from '@/components/SiteEffects';

/* Même rythme de mise à jour que les pages françaises (prix GEO calculés à l'affichage). */
export const revalidate = 3600;

/*
 * Gabarit des pages anglaises (/en/…) : mêmes en-tête et pied de page que le site français, en anglais.
 * La balise <html> du gabarit racine porte lang="fr-FR" ; le petit script la passe en « en » avant l'affichage
 * (lecteurs d'écran, traduction automatique du navigateur). Google, lui, se fie au texte et aux balises hreflang.
 */
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='en'" }} />
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      {children}
      <Footer lang="en" />
      <SiteEffects />
    </>
  );
}
