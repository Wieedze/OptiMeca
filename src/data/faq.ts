import { BUSINESS } from "./business";

export type FaqItem = { q: string; a: string };

// Questions générales, affichées sur l'accueil et reprises en FAQPage (schema.org).
// Les réponses ne reprennent que des infos déjà présentes sur le site : à faire valider par le client.
export const generalFaq: FaqItem[] = [
  {
    q: "Qu'est-ce que la reprogrammation moteur ?",
    a: "La reprogrammation moteur consiste à modifier la cartographie du calculateur (ECU) de votre véhicule pour optimiser la puissance, le couple et la consommation. Chez Optimeca, chaque fichier est adapté à votre moteur après un diagnostic complet.",
  },
  {
    q: "Quelle différence entre un Stage 1 et un Stage 2 ?",
    a: "Le Stage 1 est une reprogrammation sans modification mécanique : gain de puissance et de couple, moteur d'origine. Le Stage 2 va plus loin et nécessite des pièces adaptées (admission, échappement…) pour une performance maximale. Les deux sont sur devis selon le véhicule.",
  },
  {
    q: "Combien coûte une conversion E85 ?",
    a: "La conversion E85 (bioéthanol) est proposée à 350 €. Elle permet de réduire fortement le budget carburant, le litre d'E85 étant nettement moins cher que le sans-plomb.",
  },
  {
    q: "Le diagnostic est-il payant ?",
    a: "Le diagnostic complet coûte 60 €. Il est offert pour toute prestation réalisée chez Optimeca.",
  },
  {
    q: "Peut-on revenir à la cartographie d'origine ?",
    a: "Oui. Le fichier d'origine de votre calculateur est sauvegardé avant toute intervention : il est possible de revenir à la configuration d'origine à tout moment.",
  },
  {
    q: "Reprogrammez-vous les poids lourds et les tracteurs ?",
    a: "Oui. Optimeca reprogramme aussi les poids lourds, tracteurs et engins agricoles, avec une optimisation adaptée à un usage professionnel intensif. Tarif sur devis.",
  },
  {
    q: "Vous déplacez-vous à domicile ?",
    a: `Oui. Optimeca est basé à ${BUSINESS.city} (81) et intervient à domicile, au travail ou à la ferme dans le Tarn (81), le Tarn-et-Garonne (82) et la Haute-Garonne (31), dont Toulouse, Albi, Gaillac, Lavaur et Montauban.`,
  },
  {
    q: "Comment obtenir un devis ?",
    a: `Le devis est gratuit : appelez le ${BUSINESS.phoneDisplay} ou remplissez le formulaire de contact en indiquant la marque, le modèle, l'année et la motorisation de votre véhicule.`,
  },
];
