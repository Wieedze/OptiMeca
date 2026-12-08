import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/faq";

type FaqProps = {
  items: FaqItem[];
  title?: React.ReactNode;
};

// <details> natif : le contenu est dans le HTML (lisible par Google et les IA) même replié.
const Faq = ({
  items,
  title = (
    <>
      Questions <span className="text-accent">fréquentes</span>
    </>
  ),
}: FaqProps) => {
  return (
    <section id="faq" className="py-24 md:py-32 bg-navy border-t border-line">
      <div className="container mx-auto px-5 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <h2 className="tech-title text-4xl sm:text-5xl lg:sticky lg:top-28">{title}</h2>
        </div>

        <div className="lg:col-span-8 border-t border-line-strong">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-line-strong">
              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-start justify-between gap-6 py-6">
                <h3 className="text-lg md:text-xl font-medium text-fg group-hover:text-electric transition-colors">{item.q}</h3>
                <Plus
                  className="w-5 h-5 text-accent shrink-0 mt-1 transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="text-muted pb-7 -mt-1 max-w-[65ch] leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
