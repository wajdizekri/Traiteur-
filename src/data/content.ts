/**
 * Contenus d'exemple pour la maquette (chiffres, témoignages, étapes).
 * À remplacer par les informations réelles validées par le client.
 */
import { ClipboardList, MessageCircle, Utensils, Truck, Leaf, HeartHandshake, Clock, ShieldCheck } from "lucide-react";

export const stats = [
  { value: "10+", label: "années d'expérience" },
  { value: "1 200", label: "repas par semaine" },
  { value: "350+", label: "événements réalisés" },
  { value: "40", label: "entreprises partenaires" },
];

export const steps = [
  { icon: MessageCircle, title: "Votre demande", text: "Vous nous décrivez votre besoin par téléphone, WhatsApp ou via le formulaire." },
  { icon: ClipboardList, title: "Proposition sur mesure", text: "Nous vous envoyons un menu et un devis détaillé sous 24 h." },
  { icon: Utensils, title: "Préparation", text: "Nos cuisiniers préparent vos plats le jour même, avec des produits frais." },
  { icon: Truck, title: "Livraison & service", text: "Livraison ponctuelle à Tunis et Grand Tunis, installation et service si besoin." },
];

export const values = [
  { icon: Leaf, title: "Produits frais", text: "Légumes du marché, viandes et poissons sélectionnés chaque matin." },
  { icon: HeartHandshake, title: "Générosité", text: "Des portions copieuses et une cuisine faite comme à la maison." },
  { icon: Clock, title: "Ponctualité", text: "Des livraisons à l'heure, chaque jour, pour vos équipes et vos invités." },
  { icon: ShieldCheck, title: "Hygiène & sécurité", text: "Une cuisine maîtrisée, dans le respect strict des normes d'hygiène." },
];

export const testimonials = [
  {
    quote: "Des repas savoureux livrés à l'heure chaque jour. Nos équipes attendent la pause déjeuner avec impatience !",
    name: "Sonia B.",
    role: "Responsable RH · Entreprise à Tunis",
  },
  {
    quote: "Un buffet magnifique et généreux pour nos fiançailles. Tous nos invités nous ont demandé le nom du traiteur.",
    name: "Mehdi & Ines",
    role: "Événement privé",
  },
  {
    quote: "Des menus équilibrés que les enfants aiment vraiment. Une équipe sérieuse, à l'écoute et réactive.",
    name: "Karim T.",
    role: "Directeur d'établissement scolaire",
  },
];

export const specialties = [
  "Couscous",
  "Brik à l'œuf",
  "Tajine tunisien",
  "Ojja",
  "Méchouia",
  "Chorba",
  "Kafteji",
  "Riz djerbien",
  "Makroudh",
  "Baklawa",
];
