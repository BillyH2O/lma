import { 
  Gauge, 
  Filter, 
  CheckCircle 
} from "lucide-react";

export const howItWorksData = {
  title: "Comment ça marche ?",
  description:
    "Nos unités d'osmose inverse séparent l'eau des solutés sous l'effet d'une pression maîtrisée. Le procédé est fermé, piloté en continu, et délivre une qualité d'eau stable adaptée aux usages industriels",
  steps: [
    {
      icon: Gauge,
      title: "Mise sous pression & membrane",
      description:
        "L'eau brute est mise sous pression et envoyée vers une membrane semi-perméable à très fine porosité.",
      imageSrc: "/pilot.png",
      imageAlt: "Mise sous pression et membrane",
    },
    {
      icon: Filter,
      title: "Sélection moléculaire & Hydrodistibution",
      description:
        "Seules les molécules d'eau traversent la membrane. Les espèces plus grosses ou ionisées sont retenues. Sels, ions, métaux lourds, micro-polluants et micro-organismes sont piégés côté membrane et évacués sous forme de concentrat.",
      imageSrc: "/gibs.png",
      imageAlt: "Sélection moléculaire et hydrodistibution",
    },
    {
      icon: CheckCircle,
      title: "Hydrodistibution",
      description:
        "On récupère une eau purifiée (perméat) dont la qualité est réglée selon le besoin : process, alimentation chaudières/CT, irrigation de précision, etc.",
      imageSrc: "/bottle.jpg",
      imageAlt: "Eau purifiée",
    },
  ],
};

