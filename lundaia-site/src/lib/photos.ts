/**
 * Lundaïa — photos Unsplash par couleur / utilitaires visuels
 *
 * Les URLs pointent directement vers `images.unsplash.com` (configuré dans
 * `next.config.ts` via `remotePatterns`). Chaque composant qui consomme ces
 * photos doit prévoir un fallback SVG si le réseau est indisponible.
 */

export interface UnsplashPhoto {
  /** Identifiant Unsplash (sans le `photo-`) — on reconstruit l'URL. */
  id: string;
  alt: string;
}

export const COULEUR_PHOTOS: Record<string, UnsplashPhoto> = {
  terracotta: {
    id: "1524234107056-1c1f48f64ab8",
    alt: "Tissu terracotta noué, lumière dorée",
  },
  sable: {
    id: "1558618666-fcd25c85cd64",
    alt: "Tissu beige sable, lumière douce",
  },
  creme: {
    id: "1571945153237-4929e783af4a",
    alt: "Tissu crème texturé",
  },
  sauge: {
    id: "1558618666-fcd25c85cd64",
    alt: "Tissu vert sauge, texture mate",
  },
  or: {
    id: "1524234107056-1c1f48f64ab8",
    alt: "Tissu doré, reflets solaires",
  },
  lavande: {
    id: "1571945153237-4929e783af4a",
    alt: "Tissu lavande drapé",
  },
  bleu: {
    id: "1558618666-fcd25c85cd64",
    alt: "Tissu bleu nuit, plis doux",
  },
  rose: {
    id: "1571945153237-4929e783af4a",
    alt: "Tissu rose poudré, texture fine",
  },
};

/**
 * Construit une URL Unsplash optimisée.
 * Par défaut 800px de large, qualité 80 — suffisant pour les cartes produit
 * et largement pour le hero (next/image redimensionne à la volée).
 */
export function unsplashUrl(id: string, width = 800, quality = 80): string {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=${quality}`;
}

export function getCouleurPhoto(couleurId: string): UnsplashPhoto | undefined {
  return COULEUR_PHOTOS[couleurId];
}

/* ---------- Photos "lifestyle" ponctuelles ---------- */

export const HERO_PHOTO: UnsplashPhoto = {
  id: "1558618666-fcd25c85cd64",
  alt: "Bandana Lundaïa noué, lumière dorée de fin d'après-midi",
};

export const ROBIN_PHOTO: UnsplashPhoto = {
  id: "1508214751196-bcfd4ca60f91",
  alt: "Robin dans son atelier — lumière douce, mains au travail",
};

/* ---------- Avatars témoignages ---------- */

export const TESTIMONIAL_AVATARS: Record<
  "lea" | "marie" | "ines",
  UnsplashPhoto
> = {
  lea: {
    id: "1494790108377-be9c29b29330",
    alt: "Portrait de Léa",
  },
  marie: {
    id: "1438761681033-6461ffad8d80",
    alt: "Portrait de Marie",
  },
  ines: {
    id: "1534528741775-53994a69daeb",
    alt: "Portrait d'Inès",
  },
};
