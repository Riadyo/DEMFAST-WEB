
export type CmsPageId =
  | "accueil"
  | "a-propos"
  | "formules"
  | "contact";

export type PageSeo = {
  title: string;
  description: string;
  og_image: string;
  noindex: boolean;
};

export const PAGE_SEO_DEFAULTS: Record<CmsPageId, PageSeo> = {
  accueil: {
    title: "DEMFAST, entreprise de déménagement en Algérie",
    description:
      "Entreprise de déménagement à Alger. Déménagement national et international, transfert d’entreprises et manutention. Devis gratuit, 7 jours sur 7.",
    og_image: "/images/album/019.jpg",
    noindex: false,
  },
  "a-propos": {
    title: "À propos | DEMFAST",
    description:
      "DEMFAST étudie, planifie et réalise votre projet de déménagement jusqu’à son terme. Découvrez notre dépôt, nos véhicules et notre matériel.",
    og_image: "/images/album/009.jpg",
    noindex: false,
  },
  formules: {
    title: "Nos formules de déménagement | DEMFAST",
    description:
      "Rouge, bleu ou blanche : comparez les trois formules DEMFAST et choisissez ce que vous nous confiez. Devis gratuit.",
    og_image: "/images/album/011.jpg",
    noindex: false,
  },
  contact: {
    title: "Contact et devis gratuit | DEMFAST",
    description:
      "Demandez votre devis de déménagement gratuit ou appelez DEMFAST au 0560 93 43 43, 7 jours sur 7.",
    og_image: "/images/album/029.jpg",
    noindex: false,
  },
};
