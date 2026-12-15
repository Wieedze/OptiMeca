import { Star, MapPin, Phone, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS, PHONE_HREF } from "@/data/business";
import googleReviews from "@/data/google-reviews.json";
import heroImg from "../assets/images/realisations/intervention-habitacle.jpg";

type HeroProps = {
  /** Titre H1 (mot-clé principal de la page) */
  h1?: string;
  /** Ligne de localisation (pages villes) ; remplace la zone par défaut dans le bandeau */
  eyebrow?: string;
  subtitle?: React.ReactNode;
};

const defaultSubtitle =
  "Conversion E85, solutions FAP/EGR et AdBlue, anti-démarrage, Stage 1 et Stage 2 : Optimeca intervient chez vous ou sur votre lieu de travail, après un diagnostic complet.";

const rating = googleReviews.rating?.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const reviewsLink = googleReviews.reviewsUri || googleReviews.mapsUri;

const Hero = ({
  h1 = "Reprogrammation moteur à domicile dans le Tarn et à Toulouse",
  eyebrow,
  subtitle = defaultSubtitle,
}: HeroProps) => {
  return (
    <section id="hero" className="bg-ink pt-16 md:pt-[4.5rem]">
      <div className="container mx-auto px-5 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center py-14 md:py-20">
        <div className="lg:col-span-7">
          <h1 className="rise tech-title text-[1.7rem] leading-[1.15] sm:text-4xl sm:leading-[1.15] lg:text-5xl lg:leading-[1.15] mb-6">
            {h1}
          </h1>

          <p className="rise text-lg md:text-xl text-muted text-pretty max-w-xl mb-10" style={{ animationDelay: "0.08s" }}>
            {subtitle}
          </p>

          <div className="rise flex flex-col sm:flex-row gap-3" style={{ animationDelay: "0.16s" }}>
            <Button asChild size="lg">
              <a href="/#contact">Demander un devis</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/#services">Nos services</a>
            </Button>
          </div>
        </div>

        <img
          src={heroImg}
          alt="Intervention Optimeca à domicile : ordinateur et boîtier de reprogrammation branchés dans l'habitacle d'une DS"
          width={1050}
          height={1400}
          fetchPriority="high"
          className="chamfer w-full aspect-[4/3] lg:aspect-[5/6] lg:max-h-[34rem] object-cover object-[center_25%] lg:col-span-5"
        />
      </div>

      {/* Bandeau de preuves : faits vérifiables uniquement */}
      <div className="border-t border-line">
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
            <span>Devis gratuit</span>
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
