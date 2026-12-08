import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
};

// En-tête de section : titre à gauche, texte d'introduction aligné en bas à droite.
const SectionHeading = ({ title, intro, className }: SectionHeadingProps) => (
  <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end mb-12 md:mb-16", className)}>
    <h2 className="tech-title text-4xl sm:text-5xl lg:text-6xl lg:col-span-7">{title}</h2>
    {intro && <p className="text-muted text-lg max-w-xl lg:col-span-5 lg:justify-self-end">{intro}</p>}
  </div>
);

export default SectionHeading;
