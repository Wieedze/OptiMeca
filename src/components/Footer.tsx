import { AlertTriangle } from "lucide-react";
import { BUSINESS, ADDRESS_DISPLAY, PHONE_HREF } from "@/data/business";
import { cityPages } from "@/data/cities";
import { servicePages } from "@/data/servicePages";
import { Wordmark } from "@/components/Header";

const sectionLinks = [
  { name: "Accueil", href: "/#hero" },
  { name: "Services", href: "/#services" },
  { name: "Avantages", href: "/#avantages" },
  { name: "Expertise", href: "/#expertise" },
  { name: "Réalisations", href: "/#realisations" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact", href: "/#contact" },
];

const linkCls = "text-muted hover:text-fg transition-colors";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink border-t border-line-strong pt-16 pb-10">
      <div className="container mx-auto px-5">
        <div className="grid gap-12 md:grid-cols-12 mb-16">
          {/* Logo + NAP (identique partout : site, Google Business, annuaires) */}
          <div className="md:col-span-4">
            <a href="/" aria-label="Optimeca - accueil">
              <Wordmark className="text-3xl" />
            </a>
            <address className="not-italic text-muted mt-5 space-y-1">
              <p>Reprogrammation moteur</p>
              <p>{ADDRESS_DISPLAY}</p>
              <p>
                <a href={PHONE_HREF} className="label text-lg text-fg hover:text-electric transition-colors">
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${BUSINESS.email}`} className={linkCls}>
                  {BUSINESS.email}
                </a>
              </p>
            </address>
          </div>

          <nav aria-label="Navigation du site" className="md:col-span-2">
            <p className="label text-sm text-electric mb-4">Navigation</p>
            <ul className="space-y-2">
              {sectionLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={linkCls}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Zones d'intervention (maillage interne vers les pages locales) */}
          <nav aria-label="Prestations" className="md:col-span-3">
            <p className="label text-sm text-electric mb-4">Prestations</p>
            <ul className="space-y-2">
              {servicePages.map((page) => (
                <li key={page.path}>
                  <a href={page.path} className={linkCls}>
                    {page.breadcrumb ?? page.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Zones d'intervention" className="md:col-span-3">
            <p className="label text-sm text-electric mb-4">Zones d'intervention</p>
            <ul className="space-y-2">
              <li>
                <a href="/" className={linkCls}>
                  Reprogrammation moteur Rabastens
                </a>
              </li>
              {cityPages.map((city) => (
                <li key={city.path}>
                  <a href={city.path} className={linkCls}>
                    Reprogrammation à domicile {city.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="text-sm text-faint border-t border-line pt-6 flex flex-wrap justify-between gap-4">
          <p>© {currentYear} Optimeca. Tous droits réservés.</p>
          <a href="/mentions-legales" className="hover:text-fg transition-colors">Mentions légales et confidentialité</a>
        </div>

        <section aria-labelledby="legal-warning-title" className="mt-8 border border-accent/60 bg-accent/5 p-5 md:p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div className="space-y-3">
              <h2 id="legal-warning-title" className="text-lg font-semibold text-accent">
                Avertissement légal
              </h2>
              <p className="text-sm text-fg">
                La suppression d'une disposition anti-pollution (FAP, EGR, AdBlue) est interdite en circulation routière. Cette modification est autorisée uniquement pour un usage sur circuit fermé ou pour l'export vers des pays où cette législation ne s'applique pas.
              </p>
              <p className="text-sm italic text-muted">
                Conformément à la réglementation française en vigueur, nous déclinons toute responsabilité en cas d'utilisation non conforme sur la voie publique.
              </p>
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
};

export default Footer;
