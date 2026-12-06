/**
 * Plats et tarifs d'exemple — à valider par le client.
 */
export type MenuCategory = "entrees" | "plats" | "grillades" | "buffets" | "desserts";

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: MenuCategory;
  tags?: ("Signature" | "Végétarien" | "Traditionnel" | "Nouveau")[];
};

export const categories: { id: MenuCategory | "tous"; label: string }[] = [
  { id: "tous", label: "Tous les plats" },
  { id: "entrees", label: "Entrées" },
  { id: "plats", label: "Plats traditionnels" },
  { id: "grillades", label: "Viandes & poissons" },
  { id: "buffets", label: "Buffets & mezzés" },
  { id: "desserts", label: "Desserts" },
];

export const dishes: Dish[] = [
  {
    id: "salade-mechouia",
    name: "Salade méchouia",
    description: "Poivrons et tomates grillés, ail, huile d'olive, thon et œuf.",
    price: "6 DT",
    image: "/images/salad-egg.jpg",
    category: "entrees",
    tags: ["Traditionnel"],
  },
  {
    id: "salade-mediterraneenne",
    name: "Salade méditerranéenne",
    description: "Pois chiches, légumes croquants, herbes fraîches et citron.",
    price: "7 DT",
    image: "/images/chickpea-bowl.jpg",
    category: "entrees",
    tags: ["Végétarien"],
  },
  {
    id: "bol-fraicheur",
    name: "Bol fraîcheur du marché",
    description: "Crudités de saison, avocat, graines et vinaigrette maison.",
    price: "8 DT",
    image: "/images/veggie-bowl.jpg",
    category: "entrees",
    tags: ["Végétarien", "Nouveau"],
  },
  {
    id: "riz-djerbien",
    name: "Riz djerbien au poulet",
    description: "Riz cuit à la vapeur, poulet fermier, épices douces et légumes.",
    price: "16 DT",
    image: "/images/chicken-rice.jpg",
    category: "plats",
    tags: ["Signature", "Traditionnel"],
  },
  {
    id: "tajine-agneau",
    name: "Ragoût d'agneau aux épices",
    description: "Agneau fondant, pois chiches, cumin, carvi et harissa douce.",
    price: "19 DT",
    image: "/images/stew.jpg",
    category: "plats",
    tags: ["Traditionnel"],
  },
  {
    id: "poulet-sauce",
    name: "Poulet en sauce & pain maison",
    description: "Poulet mijoté aux tomates et épices, servi avec son pain tabouna.",
    price: "15 DT",
    image: "/images/chicken-sauce.jpg",
    category: "plats",
  },
  {
    id: "pates-sauce",
    name: "Makarouna à la tunisienne",
    description: "Pâtes en sauce rouge relevée, viande hachée et fromage.",
    price: "12 DT",
    image: "/images/pasta.jpg",
    category: "plats",
    tags: ["Traditionnel"],
  },
  {
    id: "riz-crevettes",
    name: "Riz aux fruits de mer",
    description: "Crevettes, calamars, riz parfumé au safran et coriandre.",
    price: "24 DT",
    image: "/images/shrimp-rice.jpg",
    category: "grillades",
    tags: ["Signature"],
  },
  {
    id: "saumon-citron",
    name: "Pavé de saumon au citron",
    description: "Saumon rôti, sauce crémeuse au citron et herbes fraîches.",
    price: "28 DT",
    image: "/images/salmon-pan.jpg",
    category: "grillades",
  },
  {
    id: "filet-boeuf",
    name: "Filet de bœuf grillé",
    description: "Cuisson au feu de bois, jus corsé et légumes rôtis.",
    price: "32 DT",
    image: "/images/steak.jpg",
    category: "grillades",
    tags: ["Signature"],
  },
  {
    id: "poisson-legumes",
    name: "Filet de poisson & légumes",
    description: "Poisson du jour, purée onctueuse et petits légumes glacés.",
    price: "26 DT",
    image: "/images/salmon.jpg",
    category: "grillades",
  },
  {
    id: "buffet-mezzes",
    name: "Assortiment de bouchées",
    description: "Pièces salées, sauces maison et bouchées croustillantes à partager.",
    price: "14 DT / pers.",
    image: "/images/mezze.jpg",
    category: "buffets",
    tags: ["Nouveau"],
  },
  {
    id: "buffet-crudites",
    name: "Bar à salades",
    description: "Une quinzaine de salades et crudités colorées en libre-service.",
    price: "12 DT / pers.",
    image: "/images/crudites.jpg",
    category: "buffets",
    tags: ["Végétarien"],
  },
  {
    id: "buffet-chaud",
    name: "Buffet chaud généreux",
    description: "Plats mijotés, gratins et accompagnements en chafing dish.",
    price: "22 DT / pers.",
    image: "/images/buffet.jpg",
    category: "buffets",
  },
  {
    id: "verrines-fraises",
    name: "Verrines fraise & crème",
    description: "Crème légère à la vanille et fraises fraîches.",
    price: "5 DT",
    image: "/images/verrines.jpg",
    category: "desserts",
  },
  {
    id: "plateau-fruits",
    name: "Plateau de fruits de saison",
    description: "Fruits frais découpés, dattes et fruits secs.",
    price: "8 DT / pers.",
    image: "/images/fruits.jpg",
    category: "desserts",
    tags: ["Végétarien"],
  },
];

export const gallery = [
  { src: "/images/crudites.jpg", alt: "Bar à salades" },
  { src: "/images/chicken-rice.jpg", alt: "Riz djerbien au poulet" },
  { src: "/images/wedding.jpg", alt: "Table de mariage dressée" },
  { src: "/images/chickpea-bowl.jpg", alt: "Salade méditerranéenne" },
  { src: "/images/buffet.jpg", alt: "Buffet chaud" },
  { src: "/images/salmon-pan.jpg", alt: "Saumon au citron" },
  { src: "/images/verrines.jpg", alt: "Verrines aux fraises" },
  { src: "/images/stew.jpg", alt: "Ragoût épicé" },
  { src: "/images/mezze.jpg", alt: "Bouchées à partager" },
];
