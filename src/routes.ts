import { BUSINESS, SITE_URL } from "./data/business";
import { cityPages, type CityPage } from "./data/cities";
import { generalFaq, type FaqItem } from "./data/faq";
import { services } from "./data/services";
import { servicePages } from "./data/servicePages";

export type RouteMeta = {
  path: string;
  title: string;
  description: string;
  city?: CityPage;
  /** Page mentions légales */
  legal?: boolean;
  jsonLd: object[];
};

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Liens vers les profils officiels (Google Business, Facebook, PagesJaunes…). À compléter. */
export const SAME_AS: string[] = [];

const localBusiness = {
  "@type": "AutomotiveBusiness",
  "@id": BUSINESS_ID,
  name: BUSINESS.name,
  description:
    "Spécialiste de la reprogrammation moteur à domicile, basé à Rabastens (Tarn) : Stage 1, Stage 2, conversion E85, solutions FAP/EGR/AdBlue, anti-démarrage, poids lourds et tracteurs. Intervient dans le Tarn (81), le Tarn-et-Garonne (82) et la Haute-Garonne (31).",
  url: `${SITE_URL}/`,
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  image: `${SITE_URL}/og-image.png`,
  logo: `${SITE_URL}/favicon.svg`,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.city,
    postalCode: BUSINESS.postalCode,
    addressRegion: BUSINESS.region,
    addressCountry: "FR",
  },
  geo: { "@type": "GeoCoordinates", latitude: BUSINESS.lat, longitude: BUSINESS.lng },
  openingHoursSpecification: [
    // Lun-Sam 9h-12h / 13h-18h (mêmes horaires qu'idGarages, à reporter sur la fiche Google)
    ...[
      ["09:00", "12:00"],
      ["13:00", "18:00"],
    ].map(([opens, closes]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens,
      closes,
    })),
  ],
  areaServed: [
    { "@type": "City", name: "Rabastens" },
    ...cityPages.flatMap((c) => c.areaServed.map((a) => ({ "@type": a.type, name: a.name }))),
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Reprogrammation et optimisation moteur",
    itemListElement: services.map((s) => {
      const price = s.price.match(/(\d+)/)?.[1];
      return {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.description },
        ...(price && /partir/i.test(s.price)
          ? { priceSpecification: { "@type": "PriceSpecification", minPrice: price, priceCurrency: "EUR" } }
          : price ? { price, priceCurrency: "EUR" } : {}),
      };
    }),
  },
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Optimeca",
  inLanguage: "fr-FR",
  publisher: { "@id": BUSINESS_ID },
};

const faqPage = (items: FaqItem[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

const webPage = (path: string, title: string, description: string) => ({
  "@type": "WebPage",
  "@id": `${SITE_URL}${path}#webpage`,
  url: `${SITE_URL}${path}`,
  name: title,
  description,
  inLanguage: "fr-FR",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": BUSINESS_ID },
});

const home: RouteMeta = {
  path: "/",
  title: "Reprogrammation moteur à domicile Tarn & Toulouse | Optimeca",
  description: `Optimeca, reprogrammation moteur à domicile dans le Tarn, le Tarn-et-Garonne et à Toulouse : Stage 1/2, conversion E85, FAP/EGR, AdBlue, poids lourds, tracteurs. Avis Google 5/5. Devis gratuit : ${BUSINESS.phoneDisplay}.`,
  jsonLd: [],
};
home.jsonLd = [
  { "@context": "https://schema.org", "@graph": [localBusiness, website, webPage("/", home.title, home.description), faqPage(generalFaq)] },
];

const cityRoutes: RouteMeta[] = [...cityPages, ...servicePages].map((city) => ({
  path: city.path,
  title: city.title,
  description: city.description,
  city,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@graph": [
        localBusiness,
        website,
        webPage(city.path, city.title, city.description),
        {
          "@type": "Service",
          name: city.h1,
          serviceType: city.serviceType ?? "Reprogrammation moteur",
          provider: { "@id": BUSINESS_ID },
          areaServed: city.areaServed.map((a) => ({ "@type": a.type, name: a.name })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: city.breadcrumb ?? `Reprogrammation moteur ${city.label}`, item: `${SITE_URL}${city.path}` },
          ],
        },
        faqPage(city.faq),
      ],
    },
  ],
}));

const legalTitle = "Mentions légales et confidentialité | Optimeca";
const legalDescription = "Mentions légales du site optimeca.org : éditeur, hébergeur et traitement des données du formulaire de contact.";
const legal: RouteMeta = {
  path: "/mentions-legales",
  title: legalTitle,
  description: legalDescription,
  legal: true,
  jsonLd: [{ "@context": "https://schema.org", "@graph": [website, webPage("/mentions-legales", legalTitle, legalDescription)] }],
};

export const routes: RouteMeta[] = [home, ...cityRoutes, legal];

export function findRoute(pathname: string): RouteMeta {
  const clean = pathname.replace(/\/+$/, "").replace(/\.html$/, "") || "/";
  return routes.find((r) => r.path === clean) ?? home;
}
