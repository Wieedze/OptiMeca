import { ArrowRight } from "lucide-react";
import { cityPages } from "@/data/cities";

// Section "Zones d'intervention" de l'accueil : texte local + liens vers les pages villes.
const Zones = () => {
  return (
    <section id="zones" className="py-24 md:py-32 bg-ink border-t border-line">
      <div className="container mx-auto px-5 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="tech-title text-4xl sm:text-5xl lg:text-6xl mb-8">
            À domicile&nbsp;: Tarn <span className="text-accent">&amp;</span> Toulouse
          </h2>
          <p className="text-muted text-lg leading-relaxed max-w-lg">
            Basé à Rabastens (81), Optimeca se déplace à domicile pour reprogrammer votre véhicule dans tout le Tarn
            (Gaillac, Lavaur, Albi, Graulhet, Lisle-sur-Tarn), le Tarn-et-Garonne (Montauban) et la Haute-Garonne
            (Toulouse, L'Union, Balma, Fronton).
          </p>
        </div>

        <ul className="lg:col-span-7 lg:col-start-6 border-t border-line-strong self-end">
          {cityPages.map((city) => (
            <li key={city.path} className="border-b border-line-strong">
              <a href={city.path} className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 py-8 items-center">
                <h3 className="label text-3xl md:text-4xl text-fg group-hover:text-electric transition-colors normal-case tracking-[0.01em]">
                  Reprogrammation moteur {city.label}
                </h3>
                <ArrowRight
                  className="w-7 h-7 text-electric transition-transform duration-300 group-hover:translate-x-1.5 row-span-2"
                  aria-hidden="true"
                />
                <p className="text-muted">
                  {city.communes
                    .slice(0, 6)
                    .map((c) => c.name)
                    .join(" · ")}
                </p>
                <span className="sr-only">Voir la page {city.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Zones;
