import { useState } from "react";
import { Plus } from "lucide-react";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";

// Les prestations présentées comme une fiche tarifs d'atelier : une ligne par service, détail dépliable.
const Services = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="services" className="py-24 md:py-32 bg-navy border-t border-line">
      <div className="container mx-auto px-5">
        <SectionHeading
          title={
            <>
              Solutions de <span className="text-accent">performance</span>
            </>
          }
          intro="Des solutions adaptées à chaque besoin, de l'optimisation économique à la performance maximale."
        />

        <ul className="border-t border-line-strong">
          {services.map((service, index) => {
            const isOpen = expanded === index;
            const panelId = `service-${index}`;
            return (
              <li key={service.title} className="border-b border-line-strong">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setExpanded(isOpen ? null : index)}
                  className="group w-full text-left grid grid-cols-[auto_1fr_auto] md:grid-cols-[3rem_minmax(0,16rem)_1fr_7rem_7rem_2rem] gap-x-4 md:gap-x-8 gap-y-2 items-center py-6 md:py-7 hover:bg-panel/60 transition-colors"
                >
                  <service.icon className="w-6 h-6 text-electric md:justify-self-center" aria-hidden="true" />
                  <h3 className="label text-2xl md:text-[1.7rem] text-fg leading-tight normal-case tracking-[0.02em]">
                    {service.title}
                  </h3>
                  <span className="label text-xl text-accent text-right md:hidden"><Price value={service.price} /></span>
                  <p className="col-span-3 md:col-span-1 text-muted text-base leading-relaxed">{service.description}</p>
                  <span className="hidden md:block label text-sm text-electric">{service.gain}</span>
                  <span className="hidden md:block label text-2xl text-accent text-right"><Price value={service.price} /></span>
                  <Plus
                    className={`hidden md:block w-5 h-5 text-muted group-hover:text-fg transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="grid md:grid-cols-[3rem_minmax(0,16rem)_1fr] md:gap-x-8 pb-8">
                      <div className="hidden md:block" />
                      <div className="mb-6 md:mb-0">
                        <h4 className="label text-sm text-electric mb-3">Avantages</h4>
                        <ul className="space-y-1.5 text-muted">
                          {service.details.avantages.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="label text-sm text-electric mb-3">Processus</h4>
                        <ol className="flex flex-wrap gap-x-2 gap-y-2">
                          {service.details.processus.map((step, i) => (
                            <li key={step} className="flex items-center gap-2 text-fg">
                              <span className="label text-xs text-ink bg-electric w-5 h-5 grid place-items-center">{i + 1}</span>
                              <span className="text-[0.95rem]">{step}</span>
                              {i < service.details.processus.length - 1 && <span className="text-faint" aria-hidden="true">→</span>}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-muted">
            <span className="label text-accent text-lg">Diagnostic complet : 60€</span>
          </p>
          <Button asChild size="lg">
            <a href="#contact">Demander un devis personnalisé</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;

// « À partir de 350€ » : la mention en petit au-dessus du montant, pour tenir dans la colonne prix.
function Price({ value }: { value: string }) {
  const m = value.match(/^(à partir de)\s+(.+)$/i);
  if (!m) return <>{value}</>;
  return (
    <>
      <span className="block text-xs text-muted normal-case tracking-normal">{m[1]}</span>
      {m[2]}
    </>
  );
}
