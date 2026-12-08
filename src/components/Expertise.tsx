import { Lock, Undo2, BadgeCheck } from "lucide-react";
import expertImg from "../assets/images/expert.jpeg";
import relationClientImg from "../assets/images/relation client.jpeg";
import SectionHeading from "@/components/SectionHeading";

const stats = [
  { value: "5+", label: "Années d'expérience" },
  { value: "500+", label: "Véhicules optimisés" },
  { value: "98%", label: "Clients satisfaits" },
  { value: "24h", label: "Support disponible" },
];

const guarantees = [
  {
    icon: Lock,
    title: "Garantie Constructeur",
    text: "Reprogrammation dans les limites constructeur pour préserver votre garantie",
  },
  {
    icon: Undo2,
    title: "Retour à l'Origine",
    text: "Possibilité de revenir à la cartographie d'origine à tout moment",
  },
  {
    icon: BadgeCheck,
    title: "Matériel Professionnel",
    text: "Équipements de dernière génération et logiciels professionnels certifiés",
  },
];

const Expertise = () => {
  return (
    <section id="expertise" className="py-24 md:py-32 bg-navy border-t border-line">
      <div className="container mx-auto px-5">
        <SectionHeading
          title={
            <>
              Une expertise <span className="text-electric">reconnue</span>
            </>
          }
          intro="Professionnels passionnés au service de votre performance"
        />

        {/* Deux photos décalées, légende sous l'image */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-8">
          <figure className="md:col-span-7">
            <img
              src={expertImg}
              alt="Expert en reprogrammation automobile"
              loading="lazy"
              className="chamfer w-full aspect-[4/3] object-cover"
            />
            <figcaption className="mt-5 max-w-md">
              <h3 className="label text-2xl text-fg mb-1">Expertise de haut niveau</h3>
              <p className="text-muted">Formés aux dernières technologies et techniques de reprogrammation automobile</p>
            </figcaption>
          </figure>
          <figure className="md:col-span-5 md:mt-32">
            <img
              src={relationClientImg}
              alt="Service client de qualité"
              loading="lazy"
              className="chamfer w-full aspect-[4/5] object-cover"
            />
            <figcaption className="mt-5">
              <h3 className="label text-2xl text-fg mb-1">Service client premium</h3>
              <p className="text-muted">Accompagnement personnalisé et conseils d'experts pour votre projet</p>
            </figcaption>
          </figure>
        </div>

        {/* Chiffres : une seule bande, séparée par des filets */}
        <dl className="mt-20 grid grid-cols-2 lg:grid-cols-4 border-y border-line-strong">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse py-8 px-5 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} border-line-strong`}
            >
              <dt className="label text-sm text-muted mt-2">{s.label}</dt>
              <dd className="tech-title text-4xl md:text-5xl text-accent">{s.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-14 grid md:grid-cols-3 gap-10">
          {guarantees.map((g) => (
            <li key={g.title} className="flex gap-4">
              <g.icon className="w-6 h-6 text-electric shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="label text-lg text-fg mb-1">{g.title}</h3>
                <p className="text-muted text-[0.95rem]">{g.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Expertise;
