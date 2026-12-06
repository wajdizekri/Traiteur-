import type { LucideIcon } from "lucide-react";
import { BriefcaseBusiness, GraduationCap, PartyPopper, ConciergeBell } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  image: string;
  gallery: string[];
  tagline: string;
  excerpt: string;
  description: string;
  highlights: string[];
  formulas: { name: string; detail: string; price: string }[];
};

export const services: Service[] = [
  {
    slug: "entreprises",
    title: "Traiteur pour entreprises",
    shortTitle: "Entreprises",
    icon: BriefcaseBusiness,
    image: "/images/buffet.jpg",
    gallery: ["/images/lunch-bowl.jpg", "/images/office.jpg", "/images/colorful-salad.jpg"],
    tagline: "Des repas qui font du bien à vos équipes.",
    excerpt: "Déjeuners d'affaires, séminaires, plateaux repas et pauses café pour vos collaborateurs.",
    description:
      "Nous accompagnons les entreprises de Tunis et du Grand Tunis avec une restauration fiable, savoureuse et ponctuelle. Du simple plateau repas au déjeuner de séminaire pour 300 personnes, chaque prestation est pensée pour s'adapter à votre rythme de travail.",
    highlights: [
      "Plateaux repas individuels livrés à l'heure",
      "Pauses café & viennoiseries pour vos réunions",
      "Buffets de séminaires et d'inaugurations",
      "Facturation mensuelle pour les commandes régulières",
    ],
    formulas: [
      { name: "Plateau Essentiel", detail: "Entrée, plat, dessert, pain & eau", price: "à partir de 18 DT" },
      { name: "Plateau Prestige", detail: "Entrée, plat signature, dessert maison, boisson", price: "à partir de 26 DT" },
      { name: "Pause café", detail: "Café, thé, jus frais, mignardises", price: "à partir de 9 DT" },
    ],
  },
  {
    slug: "cantines-ecoles",
    title: "Cantines & écoles",
    shortTitle: "Cantines & écoles",
    icon: GraduationCap,
    image: "/images/canteen.jpg",
    gallery: ["/images/veggie-bowl.jpg", "/images/pasta.jpg", "/images/fruits.jpg"],
    tagline: "Bien manger pour bien grandir.",
    excerpt: "Des repas équilibrés, variés et préparés chaque matin pour les élèves et le personnel.",
    description:
      "Nos menus scolaires sont conçus pour offrir aux enfants des repas équilibrés et gourmands, préparés le jour même avec des produits frais. Nous assurons la livraison quotidienne en liaison chaude et nous adaptons aux contraintes de chaque établissement.",
    highlights: [
      "Menus hebdomadaires variés et équilibrés",
      "Portions adaptées à chaque tranche d'âge",
      "Livraison quotidienne en liaison chaude",
      "Prise en compte des allergies et régimes",
    ],
    formulas: [
      { name: "Menu Écolier", detail: "Entrée, plat chaud, fruit ou laitage", price: "à partir de 7 DT" },
      { name: "Menu Collège / Lycée", detail: "Portion adaptée, pain, dessert", price: "à partir de 8,5 DT" },
      { name: "Goûter", detail: "Viennoiserie ou gâteau maison & jus", price: "à partir de 3 DT" },
    ],
  },
  {
    slug: "evenements-prives",
    title: "Événements privés",
    shortTitle: "Événements privés",
    icon: PartyPopper,
    image: "/images/wedding.jpg",
    gallery: ["/images/reception.jpg", "/images/verrines.jpg", "/images/salmon.jpg"],
    tagline: "Vos plus beaux moments, à la hauteur de vos invités.",
    excerpt: "Mariages, fiançailles, circoncisions, anniversaires : une cuisine généreuse pour vos fêtes.",
    description:
      "Parce que chaque célébration est unique, nous composons avec vous un menu sur mesure, de la cuisine tunisienne traditionnelle aux saveurs méditerranéennes plus modernes. Service à table, mise en place et équipe de serveurs sont disponibles sur demande.",
    highlights: [
      "Menus sur mesure, tunisiens & méditerranéens",
      "Service à table et maîtres d'hôtel",
      "Mise en place, vaisselle et décoration de buffet",
      "Dégustation avant l'événement",
    ],
    formulas: [
      { name: "Formule Tradition", detail: "Salades, chorba, couscous ou tajine, desserts", price: "à partir de 35 DT / pers." },
      { name: "Formule Prestige", detail: "Entrées variées, deux plats, pièce montée", price: "à partir de 55 DT / pers." },
      { name: "Sur mesure", detail: "Composez votre menu avec notre chef", price: "sur devis" },
    ],
  },
  {
    slug: "buffets-receptions",
    title: "Buffets & réceptions",
    shortTitle: "Buffets & réceptions",
    icon: ConciergeBell,
    image: "/images/spread.jpg",
    gallery: ["/images/buffet.jpg", "/images/mezze.jpg", "/images/crudites.jpg"],
    tagline: "Des buffets généreux qui rassemblent.",
    excerpt: "Buffets froids, chauds et sucrés, cocktails dînatoires et réceptions de toutes tailles.",
    description:
      "Nos buffets mettent en valeur la générosité de la table méditerranéenne : couleurs, parfums et abondance. Nous gérons l'installation, le réassort et le débarrassage pour que vous profitiez pleinement de vos invités.",
    highlights: [
      "Buffets froids, chauds et sucrés",
      "Cocktails dînatoires & pièces salées",
      "Installation et réassort pendant la réception",
      "De 20 à plus de 500 invités",
    ],
    formulas: [
      { name: "Buffet Méditerranéen", detail: "Salades, mezzés, grillades, desserts", price: "à partir de 30 DT / pers." },
      { name: "Cocktail dînatoire", detail: "12 pièces salées & sucrées par personne", price: "à partir de 25 DT / pers." },
      { name: "Buffet sucré", detail: "Pâtisseries tunisiennes & verrines", price: "à partir de 15 DT / pers." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
