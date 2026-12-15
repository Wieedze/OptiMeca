import { useRef } from "react";
import { Clock, Shield, Leaf, Droplet, ScanSearch, Undo2, ChevronLeft, ChevronRight, Star, ArrowUpRight } from "lucide-react";
import googleReviews from "@/data/google-reviews.json";
import SectionHeading from "@/components/SectionHeading";

const benefits = [
  {
    title: "Intervention Rapide",
    description: "Service en 2h chrono, directement chez vous ou au travail",
    icon: Clock,
  },
  {
    title: "Fiabilité Garantie",
    description: "Reprogrammation dans les limites constructeur, garantie respectée",
    icon: Shield,
  },
  {
    title: "Compatible E85",
    description: "Conversion bioéthanol pour diviser vos frais de carburant par 2",
    icon: Leaf,
  },
  {
    title: "Solutions FAP, EGR et AdBlue",
    description: "Une réponse aux pannes et à l'encrassement des systèmes antipollution",
    icon: Droplet,
  },
  {
    title: "Diagnostic Complet",
    description: "Votre véhicule est contrôlé avant chaque intervention",
    icon: ScanSearch,
  },
  {
    title: "Retour à l'Origine",
    description: "Le fichier d'origine est conservé et peut être remis à tout moment",
    icon: Undo2,
  },
];

// Vrais avis Google (src/data/google-reviews.json, mis à jour au build par scripts/fetch-reviews.mjs)
const testimonials = googleReviews.reviews;
const reviewsLink = googleReviews.reviewsUri || googleReviews.mapsUri;
const writeReviewLink = googleReviews.writeReviewUri || googleReviews.mapsUri;
const rating = googleReviews.rating?.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const Stars = ({ value, className = "w-4 h-4" }: { value: number; className?: string }) => (
  <span className="flex gap-0.5" aria-label={`Note ${value} sur 5`}>
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`${className} text-accent ${i < Math.round(value) ? "fill-accent" : ""}`} aria-hidden="true" />
    ))}
  </span>
);

const Benefits = () => {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="avantages" className="py-24 md:py-32 bg-ink border-t border-line">
      <div className="container mx-auto px-5">
        <SectionHeading
          title={
            <>
              Pourquoi choisir <span className="text-electric">Optimeca</span> ?
            </>
          }
          intro="Un service de proximité, du diagnostic à l'essai sur route"
        />

        {/* Liste de spécifications, pas une grille de cartes */}
        <dl className="grid md:grid-cols-2 md:gap-x-16 border-t border-line-strong">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="grid grid-cols-[2rem_1fr] gap-x-4 py-6 border-b border-line-strong">
              <benefit.icon className="w-5 h-5 text-electric mt-1" aria-hidden="true" />
              <div>
                <dt className="label text-xl text-fg mb-1">{benefit.title}</dt>
                <dd className="text-muted">{benefit.description}</dd>
              </div>
            </div>
          ))}
        </dl>

        {/* Avis Google */}
        {testimonials.length > 0 && (
          <div className="mt-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <a href={reviewsLink} target="_blank" rel="noopener noreferrer" className="group flex items-end gap-5">
                <span className="tech-title text-7xl text-accent leading-none">{rating}</span>
                <span className="pb-1">
                  <Stars value={googleReviews.rating ?? 0} className="w-5 h-5" />
                  <span className="block mt-1 text-muted group-hover:text-fg transition-colors">
                    {googleReviews.count} avis sur Google
                  </span>
                </span>
              </a>
              <div className="flex items-center gap-6">
                <a
                  href={writeReviewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label text-electric hover:text-fg transition-colors inline-flex items-center gap-1"
                >
                  Laisser un avis Google <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <div className="flex gap-2">
                  <button
                    onClick={() => scroll(-1)}
                    className="chamfer-sm w-11 h-11 grid place-items-center bg-panel hover:bg-panel-2 text-fg transition-colors"
                    aria-label="Avis précédents"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => scroll(1)}
                    className="chamfer-sm w-11 h-11 grid place-items-center bg-panel hover:bg-panel-2 text-fg transition-colors"
                    aria-label="Avis suivants"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <ul
              ref={track}
              className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 pb-2"
              aria-label="Avis clients Google"
            >
              {testimonials.map((t, i) => (
                <li
                  key={i}
                  className="snap-start shrink-0 w-[85%] sm:w-[22rem] bg-panel border border-line p-6 flex flex-col"
                >
                  <Stars value={t.rating} />
                  <blockquote className="mt-4 text-fg leading-relaxed flex-1 line-clamp-[8]">{t.text}</blockquote>
                  <footer className="mt-6 pt-4 border-t border-line">
                    <p className="label text-base text-fg normal-case tracking-normal">
                      {t.authorUri ? (
                        <a href={t.authorUri} target="_blank" rel="noopener noreferrer" className="hover:text-electric">
                          {t.author}
                        </a>
                      ) : (
                        t.author
                      )}
                    </p>
                    <p className="text-sm text-faint">Avis Google · {t.relativeTime}</p>
                  </footer>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default Benefits;
