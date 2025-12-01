export type FAQItem = {
  id: string;
  icon: string;
  question: string;
  answer: string;
};

export const faqData = {
  title: "Questions fréquentes",
  description: "Vous avez des questions ? Nous sommes là pour vous aider. ",
  link: "Contactez-nous",
  items: [
    {
      id: "item-1",
      icon: "clock",
      question: "Quel est le délai de livraison d'un système de traitement d'eau ?",
      answer: "Le délai de livraison dépend de la complexité et de la taille du système. Pour les systèmes standards, comptez entre 4 à 8 semaines. Pour les installations sur mesure, le délai peut varier de 8 à 12 semaines. Nous vous fournissons un planning détaillé dès la validation de votre projet.",
    },
    {
      id: "item-2",
      icon: "credit-card",
      question: "Quels sont les modes de paiement acceptés ?",
      answer: "Nous acceptons plusieurs modes de paiement pour votre commodité : virement bancaire, chèque, et pour les entreprises, nous proposons également des facilités de paiement échelonné. Des conditions spécifiques peuvent être négociées selon le montant et la nature du projet.",
    },
    {
      id: "item-3",
      icon: "truck",
      question: "Proposez-vous un service d'installation et de maintenance ?",
      answer: "Oui, nous proposons un service complet incluant l'installation par nos équipes qualifiées, ainsi qu'un service de maintenance préventive et corrective. Nous offrons également des contrats de maintenance annuels pour garantir le bon fonctionnement optimal de vos équipements.",
    },
    {
      id: "item-4",
      icon: "globe",
      question: "Dans quelles régions intervenez-vous ?",
      answer: "Nous intervenons principalement au Maroc et dans toute l'Afrique. Nos équipes peuvent se déplacer pour l'installation et la maintenance de nos systèmes. Pour les projets internationaux, nous étudions chaque demande au cas par cas.",
    },
    {
      id: "item-5",
      icon: "package",
      question: "Quelle garantie offrez-vous sur vos systèmes ?",
      answer: "Tous nos systèmes bénéficient d'une garantie constructeur d'un an minimum. Cette garantie couvre les défauts de fabrication et de matériel. Nous proposons également des extensions de garantie et des contrats de maintenance pour une protection prolongée de votre investissement.",
    },
  ] as FAQItem[],
};

