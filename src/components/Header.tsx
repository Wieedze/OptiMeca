import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS, PHONE_HREF } from "@/data/business";

const navLinks = [
  { name: "Accueil", href: "/#hero" },
  { name: "Services", href: "/#services" },
  { name: "Avantages", href: "/#avantages" },
  { name: "Expertise", href: "/#expertise" },
  { name: "Réalisations", href: "/#realisations" },
  { name: "Contact", href: "/#contact" },
];

export const Wordmark = ({ className = "" }: { className?: string }) => (
  <span className={`tech-title tracking-[0.04em] ${className}`}>
    <span className="text-fg">OPTI</span>
    <span className="text-accent">MECA</span>
  </span>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ink/85 backdrop-blur-md border-b border-line">
      <div className="container mx-auto px-5">
        <div className="flex items-center justify-between h-16 md:h-[4.5rem] gap-6">
          <a href="/" aria-label="Optimeca - accueil">
            <Wordmark className="text-2xl md:text-[1.7rem]" />
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="label text-[0.95rem] text-muted hover:text-fg transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <a href={PHONE_HREF} className="label text-lg text-fg hover:text-electric transition-colors inline-flex items-center gap-2">
              <Phone className="w-4 h-4 text-electric" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
            <Button asChild size="sm">
              <a href="/#contact">Devis gratuit</a>
            </Button>
          </div>

          <button
            className="md:hidden text-fg p-2 -mr-2"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-6 border-t border-line">
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="label text-xl text-fg py-3 border-b border-line"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a href={PHONE_HREF} className="label text-xl text-electric py-4 inline-flex items-center gap-2">
                <Phone className="w-5 h-5" aria-hidden="true" /> Appeler le {BUSINESS.phoneDisplay}
              </a>
              <Button asChild size="lg" className="mt-2">
                <a href="/#contact" onClick={() => setIsMenuOpen(false)}>
                  Devis gratuit
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
