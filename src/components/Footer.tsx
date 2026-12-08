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
      </div>
    </footer>
  );
};

export default Footer;
