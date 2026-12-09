import { Zap, Gauge, Fuel, Shield, Droplet, KeyRound, Truck } from "lucide-react";

// Prix affichés sur le site et repris dans les données structurées (schema.org).
export const services = [
  {
    icon: Zap,
    title: "Stage 1",
    description: "Reprogrammation optimisée sans modification mécanique. Augmentation significative de puissance et de couple.",
    gain: "Stage",
    price: "À partir de 350€",
    details: {
      avantages: ["Gain de puissance significatif", "Meilleur couple moteur", "Pas de modification mécanique", "Fichier d'origine conservé"],
      processus: ["Diagnostic initial du véhicule", "Extraction du fichier d'origine", "Optimisation personnalisée", "Flash du nouveau fichier", "Test sur route"]
    }
  },
  {
    icon: Gauge,
    title: "Stage 2",
    description: "Performance maximale avec admission et échappement sport. Pour une conduite sportive ultime.",
    gain: "Stage",
    price: "À partir de 350€",
    details: {
      avantages: ["Performance maximale", "Conduite sportive optimale", "Hardware adapté requis", "Reprise exceptionnelle"],
      processus: ["Diagnostic complet", "Vérification des hardwares", "Optimisation avancée", "Flash et calibration", "Test dynamique"]
    }
  },
  {
    icon: Fuel,
    title: "Conversion E85",
    description: "Passez au bioéthanol et économisez jusqu'à 50% à la pompe tout en gagnant en performances.",
    gain: "-50%",
    price: "350€",
    details: {
      avantages: ["Économies jusqu'à 50% à la pompe", "Gain de puissance", "Carburant écologique", "Compatible essence"],
      processus: ["Test de compatibilité", "Cartographie E85 dédiée", "Flash du calculateur", "Réglages fins", "Essai routier"]
    }
  },
  {
    icon: Shield,
    title: "Solution FAP/EGR",
    description: "Désactivation sécurisée des systèmes antipollution avec reprogrammation adaptée.",
    gain: "Fiabilité",
    price: "150€",
    details: {
      avantages: ["Fiabilité moteur accrue", "Plus d'encrassement", "Entretien simplifié", "Performance préservée"],
      processus: ["Diagnostic pollution", "Désactivation logicielle", "Reprogrammation adaptée", "Test fonctionnel", "Validation"]
    }
  },
  {
    icon: KeyRound,
    title: "Anti-démarrage",
    description: "Désactivation professionnelle de l'anti-démarrage en cas de perte de clés ou dysfonctionnement.",
    gain: "Sécurité",
    price: "250€",
    details: {
      avantages: ["Solution rapide perte de clés", "Économie vs concessionnaire", "Intervention professionnelle", "Sans remplacement BSI"],
      processus: ["Diagnostic système", "Désactivation anti-démarrage", "Test de démarrage", "Validation complète"]
    }
  },
  {
    icon: Droplet,
    title: "Solution AdBlue",
    description: "Désactivation du système AdBlue/SCR pour éliminer les problèmes de consommation et de maintenance.",
    gain: "Économie",
    price: "250€",
    details: {
      avantages: ["Plus de remplissage AdBlue", "Économie sur l'entretien", "Fini les pannes liées à l'AdBlue", "Performance préservée"],
      processus: ["Diagnostic système SCR", "Désactivation logicielle AdBlue", "Reprogrammation calculateur", "Effacement codes défauts", "Test et validation"]
    }
  },
  {
    icon: Truck,
    title: "Poids Lourds & Agricole",
    description: "Reprogrammation spécialisée pour poids lourds, tracteurs et engins agricoles. Optimisation adaptée aux contraintes professionnelles.",
    gain: "Pro",
    price: "À partir de 350€",
    details: {
      avantages: ["Optimisation pour usage intensif", "Réduction consommation carburant", "Couple moteur amélioré", "Adaptée aux contraintes professionnelles"],
      processus: ["Diagnostic véhicule professionnel", "Analyse usage et contraintes", "Reprogrammation sur-mesure", "Tests en conditions réelles", "Validation performance"]
    }
  },
];
