import { Star, MapPin, Phone, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS, PHONE_HREF } from "@/data/business";
import googleReviews from "@/data/google-reviews.json";
import heroCarImg from "../assets/images/hero-car.jpg";

type HeroProps = {
  /** Titre H1 (mot-clé principal de la page) */
  h1?: string;
  /** Ligne de localisation (pages villes) ; remplace la zone par défaut dans le bandeau */
  eyebrow?: string;
  subtitle?: React.ReactNode;
};

const defaultSubtitle = (
  <>
    Optimisez les performances de votre véhicule avec notre expertise en reprogrammation ECU.
    Jusqu'à <strong className="text-accent font-semibold">+40% de puissance</strong> et{" "}
    <strong className="text-electric font-semibold">-15% de consommation</strong>.
  </>
);

const rating = googleReviews.rating?.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const reviewsLink = googleReviews.reviewsUri || googleReviews.mapsUri;

// Courbe de banc de puissance : origine vs reprogrammée. Illustration, pas une mesure.
const DynoChart = () => (
  <figure className="relative chamfer bg-ink/70 backdrop-blur-sm border border-line p-5 pb-4">
    <div className="flex items-center justify-between mb-3">
      <span className="label text-sm text-muted">Puissance</span>
      <span className="flex items-center gap-4 label text-xs">
        <span className="flex items-center gap-1.5 text-faint">
          <span className="w-4 h-px bg-faint" aria-hidden="true" /> Origine
        </span>
        <span className="flex items-center gap-1.5 text-electric">
          <span className="w-4 h-0.5 bg-electric" aria-hidden="true" /> Reprogrammé
        </span>
      </span>
    </div>
    <div className="dyno-grid relative">
      <svg viewBox="0 0 400 220" className="w-full h-auto block" role="img" aria-label="Courbe de puissance avant et après reprogrammation">
        <path
          d="M0,205 C70,190 120,140 190,112 S320,96 400,118"
          fill="none"
          stroke="var(--color-faint)"
          strokeWidth="2"
          strokeDasharray="5 6"
        />
        <path
          className="draw"
          pathLength={1}
          d="M0,200 C70,178 120,92 190,58 S320,40 400,72"
          fill="none"
          stroke="var(--color-electric)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g className="fade-late">
          <line x1="262" y1="99" x2="262" y2="50" stroke="var(--color-accent)" strokeWidth="1.5" />
          <circle cx="262" cy="50" r="5" fill="var(--color-accent)" />
          <circle cx="262" cy="99" r="3.5" fill="var(--color-faint)" />
        </g>
      </svg>
      <span className="fade-late absolute label text-accent text-2xl leading-none" style={{ left: "68%", top: "6%" }}>
        +40%
      </span>
    </div>
    <figcaption className="flex justify-between mt-2 text-xs text-faint">
      <span className="label">Régime moteur (tr/min)</span>
      <span>Courbe indicative, gain selon véhicule</span>
    </figcaption>
  </figure>
);

const Hero = ({
  h1 = "Reprogrammation moteur à domicile dans le Tarn et à Toulouse",
  eyebrow,
  subtitle = defaultSubtitle,
}: HeroProps) => {
  return (
    <section id="hero" className="relative isolate min-h-[100svh] flex flex-col overflow-hidden pt-16 md:pt-[4.5rem]">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroCarImg}
          alt="Reprogrammation moteur Optimeca : voiture de sport optimisée"
          fetchPriority="high"
          className="w-full h-full object-cover object-[70%_center] opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>

      <div className="container mx-auto px-5 flex-1 grid lg:grid-cols-12 gap-10 items-center py-14 md:py-20">
        <div className="lg:col-span-7">
          {/* H1 : le mot-clé local est lu par Google / les IA / les lecteurs d'écran (sr-only) */}
          <h1 className="tech-title text-[2.6rem] leading-[1] sm:text-6xl lg:text-[5.25rem] mb-7">
            <span className="sr-only">{h1} : </span>
            <span className="rise block">Libérez la</span>
            <span className="rise block text-accent" style={{ animationDelay: "0.08s" }}>
              puissance
            </span>
            <span className="rise block" style={{ animationDelay: "0.16s" }}>
              de votre moteur
            </span>
          </h1>

          <p className="rise text-lg md:text-xl text-muted max-w-xl mb-10" style={{ animationDelay: "0.26s" }}>
            {subtitle}
          </p>

          <div className="rise flex flex-col sm:flex-row gap-3" style={{ animationDelay: "0.34s" }}>
            <Button asChild size="lg">
              <a href="/#contact">Demander un devis</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/#services">Nos services</a>
            </Button>
          </div>
        </div>

        <div className="hidden lg:block lg:col-span-5 rise" style={{ animationDelay: "0.4s" }}>
          <DynoChart />
        </div>
      </div>

      {/* Bandeau de preuves : faits vérifiables uniquement */}
      <div className="border-t border-line bg-ink/80 backdrop-blur-sm">
        <ul className="container mx-auto px-5 grid grid-cols-2 lg:grid-cols-4 text-sm">
          <li className="py-4 pr-4 border-r border-line">
            <a href={reviewsLink} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2">
              <Star className="w-4 h-4 text-accent fill-accent shrink-0" aria-hidden="true" />
              <span>
                <span className="label text-fg text-base">{rating}/5</span>{" "}
                <span className="text-muted group-hover:text-fg transition-colors">· {googleReviews.count} avis Google</span>
              </span>
            </a>
          </li>
          <li className="py-4 px-4 lg:border-r border-line flex items-center gap-2 text-muted">
            <MapPin className="w-4 h-4 text-electric shrink-0" aria-hidden="true" />
            <span>{eyebrow ?? "À domicile · Tarn & Toulouse"}</span>
          </li>
          <li className="py-4 pr-4 lg:px-4 border-t lg:border-t-0 border-r border-line flex items-center gap-2 text-muted">
            <Wrench className="w-4 h-4 text-electric shrink-0" aria-hidden="true" />
            <span>Diagnostic offert pour toute prestation</span>
          </li>
          <li className="py-4 px-4 border-t lg:border-t-0 border-line">
            <a href={PHONE_HREF} className="flex items-center gap-2 text-fg hover:text-electric transition-colors">
              <Phone className="w-4 h-4 text-electric shrink-0" aria-hidden="true" />
              <span className="label text-base">{BUSINESS.phoneDisplay}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Hero;
