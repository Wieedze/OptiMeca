import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CityPage } from "@/data/cities";
import { BUSINESS, PHONE_HREF } from "@/data/business";

// Contenu propre à chaque page ville : texte unique + communes desservies.
const CityIntro = ({ city }: { city: CityPage }) => {
  return (
    <section id="zone" className="py-24 md:py-32 bg-ink border-t border-line">
      <div className="container mx-auto px-5">
        <nav aria-label="Fil d'Ariane" className="text-sm text-faint mb-10">
          <a href="/" className="hover:text-electric">
            Accueil
          </a>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-muted">{city.breadcrumb ?? `Reprogrammation moteur ${city.label}`}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="tech-title text-3xl sm:text-4xl lg:text-5xl mb-8">{city.introTitle}</h2>
            <div className="space-y-5 text-muted text-lg leading-relaxed max-w-[65ch]">
              {city.intro.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-10">
              <Button asChild size="lg">
                <a href={PHONE_HREF}>
                  <Phone className="w-5 h-5" aria-hidden="true" /> {BUSINESS.phoneDisplay}
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">Demander un devis gratuit</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="label text-2xl text-fg mb-5">{city.communesTitle}</h2>
            <ul className="border-t border-line-strong">
              {city.communes.map((c) => (
                <li key={c.name} className="flex items-center justify-between gap-3 py-3 border-b border-line">
                  <span className="flex items-center gap-2 text-fg">
                    <MapPin className="w-4 h-4 text-electric shrink-0" aria-hidden="true" />
                    {c.name}
                  </span>
                  {c.distance && <span className="label text-sm text-faint whitespace-nowrap">{c.distance}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CityIntro;
