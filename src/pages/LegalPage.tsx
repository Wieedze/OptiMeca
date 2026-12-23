import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BUSINESS, PHONE_HREF } from "@/data/business";

// Mentions légales obligatoires (LCEN art. 6) + information RGPD du formulaire de contact.
// Éditeur : registre SIRENE (recherche-entreprises.api.gouv.fr), entrepreneur individuel.
const LEGAL = {
  owner: "Guillaume Garcia",
  status: "Entrepreneur individuel (EI)",
  tradeName: "Optimeca",
  // Adresse complète : obligatoire ici (LCEN), affichée nulle part ailleurs sur le site.
  address: "4 place de la Matte, 81800 Rabastens, France",
  siret: "980 103 097 00039",
  host: "Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis - cloudflare.com",
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-10">
    <h2 className="text-2xl font-semibold text-fg mb-4">{title}</h2>
    <div className="space-y-3 text-muted leading-relaxed">{children}</div>
  </section>
);

const LegalPage = () => (
  <div className="min-h-screen bg-navy">
    <Header />
    <main className="container mx-auto px-5 pt-32 pb-24 max-w-3xl">
      <nav aria-label="Fil d'Ariane" className="text-sm text-faint mb-8">
        <a href="/" className="hover:text-electric">Accueil</a>
        <span className="mx-2">/</span>
        <span className="text-muted">Mentions légales</span>
      </nav>

      <h1 className="text-4xl md:text-5xl font-semibold text-fg mb-12">Mentions légales et confidentialité</h1>

      <Section title="Éditeur du site">
        <p>
          {LEGAL.owner}, {LEGAL.status}, exerçant sous le nom commercial {LEGAL.tradeName}.
        </p>
        <p>Adresse : {LEGAL.address}</p>
        <p>SIRET : {LEGAL.siret}</p>
        <p>
          Téléphone : <a href={PHONE_HREF} className="text-fg hover:text-electric">{BUSINESS.phoneDisplay}</a> - Email :{" "}
          <a href={`mailto:${BUSINESS.email}`} className="text-fg hover:text-electric">{BUSINESS.email}</a>
        </p>
        <p>Directeur de la publication : {LEGAL.owner}</p>
      </Section>

      <Section title="Hébergement">
        <p>{LEGAL.host}</p>
      </Section>

      <Section title="Formulaire de contact et données personnelles">
        <p>
          Le formulaire de demande de devis collecte votre nom, votre téléphone, votre email, les informations sur votre
          véhicule et votre message. Ces données sont transmises par le service Web3Forms à l'adresse email d'Optimeca,
          dans le seul but de répondre à votre demande.
        </p>
        <p>
          Elles ne sont ni vendues ni cédées à des tiers, et sont conservées au maximum 3 ans après le dernier contact.
        </p>
        <p>
          Conformément au RGPD, vous pouvez demander l'accès, la rectification ou la suppression de vos données en écrivant
          à <a href={`mailto:${BUSINESS.email}`} className="text-fg hover:text-electric">{BUSINESS.email}</a>. Vous
          pouvez aussi adresser une réclamation à la CNIL (cnil.fr).
        </p>
      </Section>

      <Section title="Cookies et contenus tiers">
        <p>
          Ce site ne dépose pas de cookie publicitaire ni de mesure d'audience. La carte Google Maps intégrée et les
          polices Google Fonts sont fournies par Google, qui peut collecter des données techniques lors de leur
          affichage.
        </p>
        <p>
          Les avis et photos affichés proviennent de la fiche Google d'Optimeca et restent la propriété de leurs auteurs.
        </p>
      </Section>

      <Section title="Propriété intellectuelle">
        <p>
          Les textes, le logo et la mise en page de ce site appartiennent à Optimeca. Toute reproduction sans
          autorisation est interdite.
        </p>
      </Section>
    </main>
    <Footer />
  </div>
);

export default LegalPage;
