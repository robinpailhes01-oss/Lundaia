/**
 * Lundaïa — registre central des images
 *
 * ================================================================
 *  POUR REMPLACER LES PHOTOS PAR TES PROPRES IMAGES :
 *
 *  1. Upload tes photos dans le dossier /public/images/
 *  2. Remplace les URLs Unsplash par `/images/nom-de-ta-photo.jpg`
 *
 *  Exemple :
 *    terracotta: "/images/bandana-terracotta.jpg",
 *
 *  Format recommandé : JPG, 800×800 px minimum, fond neutre ou
 *  lifestyle (lumière du jour, peu de contexte visuel).
 *
 *  Next.js `Image` gère automatiquement le resize et la compression
 *  — pas besoin de produire plusieurs tailles à la main.
 * ================================================================
 */

export const IMAGES = {
  /**
   * Photos produit par couleur de bandana.
   * Ordre : mêmes IDs que `COULEURS` dans `src/lib/data.ts`.
   */
  bandanas: {
    terracotta:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    sable:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    creme:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    sauge:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    or: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    lavande:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    bleu: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
    rose: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80",
  },

  /** Photos "lifestyle" utilisées dans les pages d'édito. */
  lifestyle: {
    hero: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80",
    hero2:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&q=80",
    atelier:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  },

  /** Avatars des témoignages. */
  avatars: {
    lea: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    marie:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    ines: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
  },
} as const;

export type BandanaImageId = keyof typeof IMAGES.bandanas;

/**
 * Retourne l'URL du visuel d'un bandana pour un `couleurId` donné,
 * avec fallback sur terracotta si la couleur n'est pas mappée.
 */
export function getBandanaImage(couleurId: string): string {
  if (couleurId in IMAGES.bandanas) {
    return IMAGES.bandanas[couleurId as BandanaImageId];
  }
  return IMAGES.bandanas.terracotta;
}
