export const site = {
  name: "Traiteur Abou Youssef",
  shortName: "Abou Youssef",
  manager: "Nejib Khiari",
  city: "Tunis, Tunisie",
  area: "Tunis et Grand Tunis",
  phone: "+216 58 701 756",
  phoneHref: "tel:+21658701756",
  whatsappHref: "https://wa.me/21658701756",
  email: "khiarinej452@gmail.com",
  emailHref: "mailto:khiarinej452@gmail.com",
  hours: "Lun – Sam · 8h00 – 20h00",
  socials: {
    instagram: "https://www.instagram.com/traiteur_abou_youssef/",
    facebook: "https://www.facebook.com/share/1C5gkKk3eK/",
    tiktok: "https://www.tiktok.com/@traiteur.abou.yous",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
};

export const navigation: NavItem[] = [
  { label: "Accueil", href: "/" },
  {
    label: "Nos services",
    href: "/services",
    children: [
      {
        label: "Traiteur pour entreprises",
        href: "/services/entreprises",
        description: "Plateaux repas, séminaires, déjeuners d'affaires",
      },
      {
        label: "Cantines & écoles",
        href: "/services/cantines-ecoles",
        description: "Repas équilibrés livrés chaque jour",
      },
      {
        label: "Événements privés",
        href: "/services/evenements-prives",
        description: "Mariages, fiançailles, anniversaires",
      },
      {
        label: "Buffets & réceptions",
        href: "/services/buffets-receptions",
        description: "Buffets froids, chauds et sucrés",
      },
    ],
  },
  { label: "Nos menus", href: "/menus" },
  { label: "Entreprises", href: "/entreprises" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

/** Contact page with the quote tab pre-selected */
export const QUOTE_HREF = "/contact?demande=devis#formulaire";
