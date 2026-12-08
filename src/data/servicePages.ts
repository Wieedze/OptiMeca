import type { CityPage } from "./cities";
import { BUSINESS } from "./business";

// Pages par prestation : requêtes plus précises et moins concurrentielles que "reprog Toulouse".
// Même gabarit que les pages villes (CityPageView). Pas de page dédiée aux suppressions FAP/EGR/AdBlue
// (interdites en France sur les véhicules qui roulent sur route).

const zonesCommunes = [
  { name: "Toulouse" },
  { name: "Albi" },
  { name: "Montauban" },
  { name: "Gaillac" },
  { name: "Lavaur" },
  { name: "Graulhet" },
  { name: "Rabastens" },
  { name: "Saint-Sulpice-la-Pointe" },
  { name: "Lisle-sur-Tarn" },
];

const zonesAreaServed: CityPage["areaServed"] = [
  { type: "AdministrativeArea", name: "Tarn" },
  { type: "AdministrativeArea", name: "Tarn-et-Garonne" },
  { type: "AdministrativeArea", name: "Haute-Garonne" },
  { type: "City", name: "Toulouse" },
];

export const servicePages: CityPage[] = [
  {
    path: "/conversion-e85",
    label: "Conversion E85",
    breadcrumb: "Conversion E85 à domicile",
    serviceType: "Conversion E85 (bioéthanol)",
    title: "Conversion E85 à domicile Tarn & Toulouse : 350 € | Optimeca",
    description: `Conversion E85 (bioéthanol) à domicile à Toulouse, dans le Tarn et le Tarn-et-Garonne pour 350 €. Test de compatibilité, cartographie E85 dédiée, essai routier. Devis gratuit : ${BUSINESS.phoneDisplay}.`,
    eyebrow: "350 € · À domicile · Tarn & Toulouse",
    h1: "Conversion E85 à domicile dans le Tarn et à Toulouse",
    heroSubtitle:
      "Roulez au bioéthanol et divisez votre budget carburant : conversion E85 par reprogrammation, réalisée chez vous pour 350 €.",
    introTitle: "Passer à l'E85 sans bouger de chez vous",
    intro: [
      "L'E85 (superéthanol) coûte nettement moins cher que le sans-plomb à la pompe. Optimeca adapte la cartographie de votre calculateur pour que votre moteur essence fonctionne correctement à l'E85, sans boîtier additionnel.",
      "L'intervention se déroule chez vous : test de compatibilité du véhicule, lecture du fichier d'origine, cartographie E85 dédiée, flash du calculateur, réglages fins puis essai routier. Votre véhicule reste compatible avec le sans-plomb.",
      "Tarif : 350 €. Le diagnostic complet est offert. Le fichier d'origine est conservé, avec retour à l'origine possible à tout moment.",
    ],
    communesTitle: "Conversion E85 à domicile dans ces secteurs",
    communes: zonesCommunes,
    areaServed: zonesAreaServed,
    faq: [
      {
        q: "Combien coûte une conversion E85 ?",
        a: "La conversion E85 par reprogrammation coûte 350 €, déplacement à domicile compris dans la zone d'intervention (Tarn, Tarn-et-Garonne, Haute-Garonne). Le diagnostic est offert.",
      },
      {
        q: "Mon véhicule est-il compatible E85 ?",
        a: `La plupart des moteurs essence sont compatibles. Optimeca réalise un test de compatibilité avant toute conversion : donnez la marque, le modèle, l'année et la motorisation au ${BUSINESS.phoneDisplay}.`,
      },
      {
        q: "Puis-je encore rouler au sans-plomb après la conversion ?",
        a: "Oui, le véhicule reste compatible avec le sans-plomb. Vous pouvez alterner selon les stations disponibles.",
      },
    ],
  },
  {
    path: "/reprogrammation-stage-1-stage-2",
    label: "Stage 1 & Stage 2",
    breadcrumb: "Reprogrammation Stage 1 et Stage 2",
    serviceType: "Reprogrammation moteur Stage 1 et Stage 2",
    title: "Reprogrammation Stage 1 et Stage 2 à domicile | Tarn & Toulouse - Optimeca",
    description: `Reprogrammation Stage 1 et Stage 2 à domicile à Toulouse, dans le Tarn et le Tarn-et-Garonne : plus de puissance et de couple, cartographie sur mesure, fichier d'origine conservé. Devis gratuit : ${BUSINESS.phoneDisplay}.`,
    eyebrow: "Stage 1 · Stage 2 · À domicile",
    h1: "Reprogrammation Stage 1 et Stage 2 à domicile",
    heroSubtitle:
      "Plus de puissance, plus de couple, des reprises franches : une cartographie optimisée pour votre moteur, réalisée chez vous dans le Tarn, le Tarn-et-Garonne et à Toulouse.",
    introTitle: "Stage 1 ou Stage 2 : lequel choisir ?",
    intro: [
      "Le Stage 1 est une reprogrammation sans modification mécanique. Le fichier du calculateur est optimisé pour votre moteur : gain significatif de puissance et de couple, meilleures reprises, moteur d'origine.",
      "Le Stage 2 va plus loin et demande des pièces adaptées (admission, échappement…). Optimeca vérifie d'abord le matériel installé, puis réalise une optimisation avancée et une calibration complète, suivies d'un test dynamique.",
      "Dans les deux cas, l'intervention commence par un diagnostic complet (offert) et la sauvegarde du fichier d'origine. Tarif sur devis selon le véhicule : voitures, utilitaires, poids lourds et tracteurs.",
    ],
    communesTitle: "Stage 1 et Stage 2 à domicile dans ces secteurs",
    communes: zonesCommunes,
    areaServed: zonesAreaServed,
    faq: [
      {
        q: "Combien coûte un Stage 1 ?",
        a: `Le Stage 1 et le Stage 2 sont sur devis, selon le véhicule et la motorisation. Le devis est gratuit au ${BUSINESS.phoneDisplay} ou via le formulaire.`,
      },
      {
        q: "Faut-il modifier le moteur pour un Stage 1 ?",
        a: "Non. Le Stage 1 est une reprogrammation logicielle, sans modification mécanique. Le Stage 2 nécessite en revanche des pièces adaptées.",
      },
      {
        q: "Peut-on revenir à l'origine après un Stage 1 ?",
        a: "Oui. Le fichier d'origine est sauvegardé avant l'intervention et peut être remis à tout moment.",
      },
    ],
  },
  {
    path: "/mecanique-a-domicile",
    label: "Mécanique à domicile",
    breadcrumb: "Mécanique à domicile",
    serviceType: "Mécanique automobile à domicile",
    hideServices: true,
    title: "Mécanicien à domicile Tarn & Toulouse : entretien, freins, diagnostic | Optimeca",
    description: `Mécanique automobile à domicile dans le Tarn, le Tarn-et-Garonne et à Toulouse : révision, vidange, freins, batterie, démarreur, alternateur, diagnostic électronique. Devis gratuit : ${BUSINESS.phoneDisplay}.`,
    eyebrow: "Entretien · Réparation · Diagnostic · À domicile",
    h1: "Mécanicien à domicile dans le Tarn et à Toulouse",
    heroSubtitle:
      "Révision, vidange, freins, batterie, diagnostic électronique : Optimeca entretient et répare votre voiture chez vous ou sur votre lieu de travail.",
    introTitle: "L'entretien de votre voiture, sans passer au garage",
    intro: [
      "En plus de la reprogrammation, Optimeca assure l'entretien courant et les réparations mécaniques à domicile. Vous gagnez le temps du dépôt et de la récupération au garage.",
      "Entretien et révision : révision et vidange, révision constructeur, liquide de refroidissement, liquide de freins, bougies, filtre d'habitacle, diagnostic sécurité et diagnostic électronique.",
      "Mécanique : freinage, échappement, alternateur, démarreur, batterie, courroie d'accessoires, vanne EGR et entretien du filtre à particules, ainsi que la réparation de crevaison. Tarifs sur devis.",
    ],
    communesTitle: "Mécanique à domicile dans ces secteurs",
    communes: zonesCommunes,
    areaServed: zonesAreaServed,
    faq: [
      {
        q: "Quelles réparations pouvez-vous faire à domicile ?",
        a: "Révision et vidange, freins, batterie, démarreur, alternateur, échappement, courroie d'accessoires, vanne EGR, entretien du FAP, bougies, liquides, diagnostic électronique et réparation de crevaison.",
      },
      {
        q: "Combien coûte un entretien à domicile ?",
        a: `Les tarifs dépendent du véhicule et de l'intervention. Demandez un devis gratuit au ${BUSINESS.phoneDisplay} en indiquant la marque, le modèle, l'année et la motorisation.`,
      },
      {
        q: "Où intervenez-vous ?",
        a: "Dans le Tarn (81), le Tarn-et-Garonne (82) et la Haute-Garonne (31), notamment à Toulouse, Albi, Montauban, Gaillac, Lavaur et Graulhet.",
      },
    ],
  },
];
