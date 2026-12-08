import type { FaqItem } from "./faq";
import { BUSINESS } from "./business";

export type CityPage = {
  path: string;
  /** Nom court utilisé dans les liens et le fil d'Ariane */
  label: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  heroSubtitle: string;
  introTitle: string;
  intro: string[];
  communesTitle: string;
  communes: { name: string; distance?: string }[];
  /** Zones déclarées dans le schema.org (areaServed) */
  areaServed: { type: "City" | "AdministrativeArea"; name: string }[];
  faq: FaqItem[];
  /** Texte du fil d'Ariane (défaut : "Reprogrammation moteur {label}") */
  breadcrumb?: string;
  /** Type de service déclaré dans le schema.org (défaut : "Reprogrammation moteur") */
  serviceType?: string;
  /** Masque la grille des services de reprogrammation (ex. page mécanique) */
  hideServices?: boolean;
};

// Optimeca intervient À DOMICILE (fiche Google : Tarn 81, Tarn-et-Garonne 82, Haute-Garonne 31).
export const cityPages: CityPage[] = [
  {
    path: "/reprogrammation-moteur-toulouse",
    label: "Toulouse",
    title: "Reprogrammation moteur à domicile Toulouse | Stage 1, E85 - Optimeca",
    description: `Reprogrammation moteur à domicile à Toulouse et en Haute-Garonne : Stage 1 et 2, conversion E85, FAP/EGR, AdBlue, poids lourds et tracteurs. Note Google 5/5. Devis gratuit : ${BUSINESS.phoneDisplay}.`,
    eyebrow: "À domicile · Toulouse & Haute-Garonne",
    h1: "Reprogrammation moteur à domicile à Toulouse",
    heroSubtitle:
      "Stage 1, Stage 2, conversion E85 et solutions FAP/EGR/AdBlue réalisés chez vous, à Toulouse et dans toute la Haute-Garonne. Pas besoin de vous déplacer : Optimeca vient à vous.",
    introTitle: "Votre reprog à Toulouse, sans bouger de chez vous",
    intro: [
      "Optimeca se déplace à domicile ou sur votre lieu de travail à Toulouse et dans toute l'agglomération toulousaine. La reprogrammation est réalisée sur place, avec un matériel professionnel : vous n'avez pas à immobiliser votre véhicule dans un garage.",
      "Chaque intervention commence par un diagnostic complet du véhicule (offert pour toute prestation) et une lecture du fichier d'origine du calculateur. La cartographie est ensuite optimisée pour votre moteur : Stage 1 sans modification mécanique, Stage 2 avec pièces adaptées, ou conversion E85 pour réduire votre budget carburant.",
      "Voitures, utilitaires, poids lourds et tracteurs, essence et diesel. Le fichier d'origine est conservé, avec retour à la cartographie d'origine possible à tout moment.",
    ],
    communesTitle: "Secteurs desservis à domicile en Haute-Garonne",
    communes: [
      { name: "Toulouse" },
      { name: "L'Union" },
      { name: "Balma" },
      { name: "Saint-Jean" },
      { name: "Castelginest" },
      { name: "Montastruc-la-Conseillère" },
      { name: "Bessières" },
      { name: "Villemur-sur-Tarn" },
      { name: "Buzet-sur-Tarn" },
      { name: "Fronton" },
    ],
    areaServed: [
      { type: "City", name: "Toulouse" },
      { type: "AdministrativeArea", name: "Haute-Garonne" },
    ],
    faq: [
      {
        q: "Faites-vous la reprogrammation moteur à domicile à Toulouse ?",
        a: `Oui. Optimeca se déplace à votre domicile ou sur votre lieu de travail à Toulouse et en Haute-Garonne. Appelez le ${BUSINESS.phoneDisplay} pour convenir d'un rendez-vous.`,
      },
      {
        q: "Combien coûte une reprogrammation à Toulouse chez Optimeca ?",
        a: "Le Stage 1 et le Stage 2 sont sur devis selon le véhicule. Conversion E85 : 350 €. Suppression FAP/EGR : 150 €. Suppression AdBlue : 250 €. Diagnostic complet à 60 €, offert pour toute prestation.",
      },
      {
        q: "Comment préparer l'intervention ?",
        a: `Indiquez la marque, le modèle, l'année et la motorisation de votre véhicule par téléphone au ${BUSINESS.phoneDisplay} ou via le formulaire de devis. Optimeca vérifie la compatibilité avant de se déplacer.`,
      },
    ],
  },
  {
    path: "/reprogrammation-moteur-tarn",
    label: "Tarn (81)",
    title: "Reprogrammation moteur à domicile Tarn (81) | Albi, Gaillac - Optimeca",
    description: `Reprogrammation moteur à domicile dans le Tarn et le Tarn-et-Garonne : Gaillac, Albi, Lavaur, Graulhet, Montauban. Stage 1/2, E85, FAP/EGR, AdBlue, tracteurs. Devis gratuit : ${BUSINESS.phoneDisplay}.`,
    eyebrow: "À domicile · Tarn (81) & Tarn-et-Garonne (82)",
    h1: "Reprogrammation moteur à domicile dans le Tarn",
    heroSubtitle:
      "Basé à Rabastens, Optimeca se déplace chez vous dans tout le Tarn et le Tarn-et-Garonne : Stage 1, Stage 2, conversion E85, FAP/EGR, AdBlue, poids lourds et tracteurs.",
    introTitle: "Le spécialiste reprog du Tarn qui vient à vous",
    intro: [
      "Basé à Rabastens (81800), Optimeca intervient à domicile, au travail ou à la ferme dans tout le Tarn : Gaillac, Lavaur, Lisle-sur-Tarn, Saint-Sulpice-la-Pointe, Graulhet, Albi, et jusqu'au Tarn-et-Garonne.",
      "Optimeca propose la reprogrammation Stage 1 et Stage 2, la conversion E85 (bioéthanol), les solutions FAP, EGR et AdBlue, ainsi que la désactivation d'anti-démarrage. Chaque intervention démarre par un diagnostic complet, offert pour toute prestation.",
      "Territoire agricole oblige, Optimeca reprogramme aussi tracteurs, engins agricoles et poids lourds directement sur place, avec une cartographie pensée pour l'usage intensif : couple amélioré et consommation réduite.",
    ],
    communesTitle: "Secteurs desservis à domicile dans le Tarn et le Tarn-et-Garonne",
    communes: [
      { name: "Rabastens" },
      { name: "Saint-Sulpice-la-Pointe" },
      { name: "Lisle-sur-Tarn" },
      { name: "Gaillac" },
      { name: "Lavaur" },
      { name: "Graulhet" },
      { name: "Albi" },
      { name: "Castres" },
      { name: "Montauban" },
    ],
    areaServed: [
      { type: "AdministrativeArea", name: "Tarn" },
      { type: "AdministrativeArea", name: "Tarn-et-Garonne" },
      { type: "City", name: "Albi" },
      { type: "City", name: "Gaillac" },
      { type: "City", name: "Lavaur" },
      { type: "City", name: "Montauban" },
    ],
    faq: [
      {
        q: "Où faire reprogrammer sa voiture dans le Tarn ?",
        a: `Optimeca, basé à ${BUSINESS.city} (81800), se déplace à domicile dans tout le Tarn et le Tarn-et-Garonne : Gaillac, Lavaur, Albi, Graulhet, Montauban et alentours. Devis gratuit au ${BUSINESS.phoneDisplay}.`,
      },
      {
        q: "Faites-vous la conversion E85 dans le Tarn ?",
        a: "Oui, la conversion E85 est réalisée à domicile pour 350 €, après un test de compatibilité du véhicule.",
      },
      {
        q: "Reprogrammez-vous les tracteurs et engins agricoles sur place ?",
        a: "Oui, Optimeca reprogramme tracteurs, engins agricoles et poids lourds directement sur place, avec une optimisation adaptée aux contraintes professionnelles. Tarif sur devis.",
      },
    ],
  },
];
