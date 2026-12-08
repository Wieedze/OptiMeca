import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { BUSINESS, ADDRESS_DISPLAY, PHONE_HREF } from "@/data/business";

const contactInfo = [
  {
    icon: MapPin,
    title: "Adresse",
    value: ADDRESS_DISPLAY,
    href: "https://www.google.com/maps/search/?api=1&query=Optimeca+4+place+de+la+Matte+81800+Rabastens",
  },
  {
    icon: Mail,
    title: "Email",
    value: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
  },
  {
    icon: Clock,
    title: "Horaires",
    value: BUSINESS.hoursDisplay,
  },
];

type Status = "idle" | "sending" | "success" | "error";

const emptyForm = { nom: "", telephone: "", email: "", vehicule: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const formDataToSend = new FormData(e.currentTarget);
    formDataToSend.append("access_key", "61c4f273-b53b-4145-b7a0-c12c3566c0cc");
    formDataToSend.append("subject", `Demande de devis - ${formData.vehicule}`);
    formDataToSend.append("from_name", "Formulaire Optimeca");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formDataToSend,
      });
      const data = await response.json();
      if (data.success) {
        setStatus("success");
        setFormData(emptyForm);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const field = "space-y-1";
  const labelCls = "label text-xs text-muted";

  return (
    <section id="contact" className="py-24 md:py-32 bg-ink border-t border-line">
      <div className="container mx-auto px-5">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10">
          {/* Colonne gauche : appel direct, l'action principale d'un service à domicile */}
          <div className="lg:col-span-5">
            <h2 className="tech-title text-4xl sm:text-5xl lg:text-6xl mb-6">
              Prêt à <span className="text-accent">optimiser</span> ?
            </h2>
            <p className="text-muted text-lg max-w-md mb-10">
              Contactez-nous pour un devis personnalisé gratuit. Notre équipe vous répondra sous 24h.
            </p>

            <a href={PHONE_HREF} className="group block border-y border-line-strong py-6 mb-8">
              <span className="label text-sm text-muted flex items-center gap-2 mb-1">
                <Phone className="w-4 h-4 text-electric" aria-hidden="true" /> Téléphone
              </span>
              <span className="tech-title text-3xl sm:text-4xl text-fg group-hover:text-accent transition-colors">
                {BUSINESS.phoneDisplay}
              </span>
            </a>

            <dl className="space-y-5">
              {contactInfo.map((item) => (
                <div key={item.title} className="grid grid-cols-[1.5rem_1fr] gap-x-3">
                  <item.icon className="w-5 h-5 text-electric mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="label text-xs text-muted">{item.title}</dt>
                    <dd className="text-fg">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="hover:text-electric underline decoration-line-strong hover:decoration-electric transition-colors"
                          {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-10 border border-line">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5757.49594349575!2d1.7202390767235944!3d43.81958684165275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12ac29065cd93503%3A0x1b0d68f0ed99111a!2s4%20Pl.%20de%20la%20Matte%2C%2081800%20Rabastens!5e0!3m2!1sfr!2sfr!4v1766397054898!5m2!1sfr!2sfr"
                width="100%"
                height="260"
                style={{ border: 0, filter: "grayscale(0.6) contrast(1.05)" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Plan d'accès Optimeca à Rabastens"
                className="w-full h-56 md:h-64 block"
              />
            </div>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="chamfer bg-panel p-7 md:p-10">
              <h3 className="label text-2xl text-fg mb-8">Demande de devis</h3>

              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="grid sm:grid-cols-2 gap-7">
                  <div className={field}>
                    <Label htmlFor="nom" className={labelCls}>Nom</Label>
                    <Input id="nom" type="text" name="nom" autoComplete="name" value={formData.nom} onChange={handleChange} required placeholder="Votre nom" />
                  </div>
                  <div className={field}>
                    <Label htmlFor="telephone" className={labelCls}>Téléphone</Label>
                    <Input id="telephone" type="tel" name="telephone" autoComplete="tel" value={formData.telephone} onChange={handleChange} required placeholder="06 00 00 00 00" />
                  </div>
                </div>

                <div className={field}>
                  <Label htmlFor="email" className={labelCls}>Email</Label>
                  <Input id="email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required placeholder="votre@email.com" />
                </div>

                <div className={field}>
                  <Label htmlFor="vehicule" className={labelCls}>Véhicule</Label>
                  <Input id="vehicule" type="text" name="vehicule" value={formData.vehicule} onChange={handleChange} required placeholder="Marque, Modèle, Année, Motorisation" />
                </div>

                <div className={field}>
                  <Label htmlFor="message" className={labelCls}>Message</Label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} placeholder="Décrivez votre projet..." />
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> Envoi en cours
                    </>
                  ) : (
                    "Envoyer la demande"
                  )}
                </Button>

                <div aria-live="polite">
                  {status === "success" && (
                    <p className="flex items-start gap-3 text-[#6ee7b7]">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      Merci ! Votre demande a été envoyée. Nous vous contacterons sous 24h.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="flex items-start gap-3 text-[#fca5a5]">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      Erreur lors de l'envoi. Contactez-nous au {BUSINESS.phoneDisplay}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
