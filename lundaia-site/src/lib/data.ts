/**
 * Lundaïa — catalogue source of truth
 * Couleurs, charms et produits "featured" consommés par le site et le configurateur.
 */

/* ============================================================
 *  Types
 * ============================================================ */

export type Tier = "essentiel" | "signature" | "rituel";

export interface TierPrices {
  essentiel: number;
  signature: number;
  rituel: number;
}

export interface Couleur {
  id: string;
  nom: string;
  hex: string;
  chakra: string;
  chakraDesc: string;
  signes: string[];
  affirmation: string;
  intention: string;
  prix: TierPrices;
}

export interface Charm {
  id: string;
  nom: string;
  symbole: string;
  signification: string;
  description: string;
}

export interface FeaturedProduct {
  slug: string;
  nom: string;
  couleurId: string;
  tier: Tier;
  prix: number;
}

export interface Produit extends FeaturedProduct {
  featured: boolean;
}

/* ============================================================
 *  Palette — 8 couleurs, chacune reliée à un chakra
 *  Tarif unifié : 25 € Essentiel / 39 € Signature / 55 € Rituel
 * ============================================================ */

const PRIX: TierPrices = { essentiel: 25, signature: 39, rituel: 55 };

export const couleurs: Couleur[] = [
  {
    id: "terracotta",
    nom: "Terracotta",
    hex: "#C26348",
    chakra: "Muladhara",
    chakraDesc:
      "Le chakra racine — ancrage, stabilité, enracinement dans le corps et la terre.",
    signes: ["Bélier", "Taureau", "Scorpion"],
    affirmation: "Je suis enracinée, je suis en sécurité, j'appartiens à la Terre.",
    intention: "Ancrage & vitalité",
    prix: PRIX,
  },
  {
    id: "sable",
    nom: "Sable",
    hex: "#DDD0B8",
    chakra: "Manipura",
    chakraDesc:
      "Le chakra du plexus solaire — confiance douce, pouvoir personnel et rayonnement tranquille.",
    signes: ["Vierge", "Capricorne", "Taureau"],
    affirmation: "Je m'offre la douceur du monde, je rayonne sans effort.",
    intention: "Douceur & confiance",
    prix: PRIX,
  },
  {
    id: "creme",
    nom: "Crème",
    hex: "#F7F2EA",
    chakra: "Sahasrara",
    chakraDesc:
      "Le chakra couronne — ouverture à la lumière, connexion au divin et à l'infini.",
    signes: ["Poissons", "Verseau", "Sagittaire"],
    affirmation: "Je suis reliée à la lumière, je suis guidée, je suis.",
    intention: "Lumière & élévation",
    prix: PRIX,
  },
  {
    id: "sauge",
    nom: "Sauge",
    hex: "#7D8F6E",
    chakra: "Anahata",
    chakraDesc:
      "Le chakra du cœur — compassion, guérison, lien à la nature et aux vivants.",
    signes: ["Taureau", "Vierge", "Balance"],
    affirmation: "Mon cœur est un jardin, j'aime et je laisse être.",
    intention: "Guérison & compassion",
    prix: PRIX,
  },
  {
    id: "or",
    nom: "Or",
    hex: "#B8892A",
    chakra: "Manipura",
    chakraDesc:
      "Le chakra du plexus solaire — feu intérieur, volonté lumineuse, affirmation de soi.",
    signes: ["Lion", "Bélier", "Sagittaire"],
    affirmation: "Je suis mon propre soleil, je brille de ma propre lumière.",
    intention: "Puissance & rayonnement",
    prix: PRIX,
  },
  {
    id: "lavande",
    nom: "Lavande",
    hex: "#9B8BB0",
    chakra: "Ajna",
    chakraDesc:
      "Le troisième œil — intuition, clarté intérieure, écoute de la voix subtile.",
    signes: ["Poissons", "Scorpion", "Cancer"],
    affirmation: "Je fais confiance à ce que je sens, mon intuition me guide.",
    intention: "Intuition & clarté",
    prix: PRIX,
  },
  {
    id: "bleu",
    nom: "Bleu",
    hex: "#A8B5C8",
    chakra: "Vishuddha",
    chakraDesc:
      "Le chakra de la gorge — parole juste, vérité, expression libre de l'être.",
    signes: ["Gémeaux", "Verseau", "Balance"],
    affirmation: "Je parle ma vérité avec grâce, ma voix est un rituel.",
    intention: "Vérité & expression",
    prix: PRIX,
  },
  {
    id: "rose",
    nom: "Rose",
    hex: "#C4A8B0",
    chakra: "Anahata",
    chakraDesc:
      "Le chakra du cœur — tendresse pour soi, amour inconditionnel, pardon.",
    signes: ["Cancer", "Balance", "Taureau"],
    affirmation: "Je mérite la tendresse, je suis aimée telle que je suis.",
    intention: "Tendresse & amour de soi",
    prix: PRIX,
  },
];

/* ============================================================
 *  Charms — 12 symboles à assembler sur le bandana
 * ============================================================ */

export const charms: Charm[] = [
  {
    id: "soleil",
    nom: "Soleil",
    symbole: "✦",
    signification: "Vitalité & feu intérieur",
    description:
      "Le soleil rappelle que la lumière habite déjà en vous. Il illumine les jours sans éclat.",
  },
  {
    id: "lune",
    nom: "Lune",
    symbole: "◐",
    signification: "Cycles & féminin sacré",
    description:
      "La lune honore l'art de se laisser transformer — croître, plénitude, se retirer, renaître.",
  },
  {
    id: "etoile",
    nom: "Étoile",
    symbole: "★",
    signification: "Direction & destinée",
    description:
      "L'étoile guide le voyageur. Elle rappelle que votre chemin est inscrit dans le ciel.",
  },
  {
    id: "lotus",
    nom: "Lotus",
    symbole: "❋",
    signification: "Éveil & pureté",
    description:
      "Le lotus pousse dans la boue et fleurit intacte. Symbole de la beauté qui naît des épreuves.",
  },
  {
    id: "plume",
    nom: "Plume",
    symbole: "⚘",
    signification: "Liberté & légèreté",
    description:
      "La plume invite à déposer ce qui pèse. Elle est le souffle qui emporte et élève.",
  },
  {
    id: "oeil",
    nom: "Œil",
    symbole: "◉",
    signification: "Protection & clairvoyance",
    description:
      "L'œil veille. Il éloigne le regard lourd et ouvre la vision intérieure.",
  },
  {
    id: "infini",
    nom: "Infini",
    symbole: "∞",
    signification: "Éternité & continuité",
    description:
      "L'infini murmure que rien ne se perd. Les liens, les âmes, les saisons reviennent.",
  },
  {
    id: "coeur",
    nom: "Cœur",
    symbole: "♡",
    signification: "Amour & tendresse",
    description:
      "Le cœur se porte comme une offrande. À soi d'abord, puis au monde en cascade.",
  },
  {
    id: "ancre",
    nom: "Ancre",
    symbole: "⚓",
    signification: "Ancrage & stabilité",
    description:
      "L'ancre rappelle les racines. Quoi qu'il advienne, vous tenez.",
  },
  {
    id: "papillon",
    nom: "Papillon",
    symbole: "❈",
    signification: "Transformation & renaissance",
    description:
      "Le papillon célèbre les mues silencieuses — celles que personne ne voit venir.",
  },
  {
    id: "cristal",
    nom: "Cristal",
    symbole: "◆",
    signification: "Clarté & vibration",
    description:
      "Le cristal accorde et amplifie. Il tient l'intention aussi longtemps que vous.",
  },
  {
    id: "croissant",
    nom: "Croissant",
    symbole: "☽",
    signification: "Nouveaux commencements",
    description:
      "Le croissant ouvre les seuils. Chaque nouvelle lune est une nouvelle page offerte.",
  },
];

/* ============================================================
 *  Produits mis en avant sur la page d'accueil
 * ============================================================ */

export const featuredProducts: FeaturedProduct[] = [
  {
    slug: "rituel-du-matin",
    nom: "Rituel du matin",
    couleurId: "terracotta",
    tier: "rituel",
    prix: PRIX.rituel,
  },
  {
    slug: "lune-dargent",
    nom: "Lune d'argent",
    couleurId: "lavande",
    tier: "signature",
    prix: PRIX.signature,
  },
  {
    slug: "coeur-de-sauge",
    nom: "Cœur de sauge",
    couleurId: "sauge",
    tier: "signature",
    prix: PRIX.signature,
  },
  {
    slug: "souffle-dor",
    nom: "Souffle d'or",
    couleurId: "or",
    tier: "rituel",
    prix: PRIX.rituel,
  },
  {
    slug: "tendresse",
    nom: "Tendresse",
    couleurId: "rose",
    tier: "essentiel",
    prix: PRIX.essentiel,
  },
  {
    slug: "voix-claire",
    nom: "Voix claire",
    couleurId: "bleu",
    tier: "signature",
    prix: PRIX.signature,
  },
];

/* ============================================================
 *  Helpers
 * ============================================================ */

export const getCouleur = (id: string): Couleur | undefined =>
  couleurs.find((c) => c.id === id);

export const getCharm = (id: string): Charm | undefined =>
  charms.find((c) => c.id === id);

export const TIER_LABEL: Record<Tier, string> = {
  essentiel: "Essentiel",
  signature: "Signature",
  rituel: "Rituel",
};

/* ============================================================
 *  Exports "ergonomiques" utilisés par la homepage
 *    — COULEURS : alias majuscule de `couleurs`
 *    — PRODUITS : catalogue complet, chaque item avec un flag `featured`
 * ============================================================ */

export const COULEURS = couleurs;

export const CHARMS = charms;

export const PRODUITS: Produit[] = featuredProducts.map((p) => ({
  ...p,
  featured: true,
}));

/* ============================================================
 *  Formats de bandana
 * ============================================================ */

export type FormatId = "carre" | "reversible";

export interface FormatBandana {
  id: FormatId;
  nom: string;
  court: string;
  description: string;
  prixMin: number;
  tier: Tier;
}

export const FORMATS: FormatBandana[] = [
  {
    id: "carre",
    nom: "Bandana carré 90×90",
    court: "Carré 90×90",
    description: "Le carré classique à nouer. Infini dans ses styles.",
    prixMin: 25,
    tier: "essentiel",
  },
  {
    id: "reversible",
    nom: "Bandeau réversible",
    court: "Bandeau réversible",
    description:
      "Côté uni + côté imprimé. Deux humeurs, un seul accessoire.",
    prixMin: 35,
    tier: "signature",
  },
];

export const getFormat = (id: FormatId | null): FormatBandana | undefined =>
  FORMATS.find((f) => f.id === id);

/* ============================================================
 *  Chakras — liste "canonique" pour l'onglet chakra du configurateur
 * ============================================================ */

export interface Chakra {
  nom: string;
  sousTitre: string;
  principal: string;
}

export const CHAKRAS_LIST: Chakra[] = [
  { nom: "Muladhara", sousTitre: "Racine", principal: "#C26348" },
  { nom: "Manipura", sousTitre: "Plexus solaire", principal: "#B8892A" },
  { nom: "Anahata", sousTitre: "Cœur", principal: "#7D8F6E" },
  { nom: "Vishuddha", sousTitre: "Gorge", principal: "#A8B5C8" },
  { nom: "Ajna", sousTitre: "Troisième œil", principal: "#9B8BB0" },
  { nom: "Sahasrara", sousTitre: "Couronne", principal: "#F7F2EA" },
];

export const getCouleursByChakra = (chakraNom: string): Couleur[] =>
  COULEURS.filter((c) => c.chakra === chakraNom);

/* ============================================================
 *  Signes astrologiques
 * ============================================================ */

export const SIGNES: string[] = [
  "Bélier",
  "Taureau",
  "Gémeaux",
  "Cancer",
  "Lion",
  "Vierge",
  "Balance",
  "Scorpion",
  "Sagittaire",
  "Capricorne",
  "Verseau",
  "Poissons",
];

export const getCouleursBySigne = (signe: string): Couleur[] =>
  COULEURS.filter((c) => c.signes.includes(signe));
