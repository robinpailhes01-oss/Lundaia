/**
 * Lundaïa — variants Framer Motion partagées
 *
 * Toutes les sections de la homepage utilisent ce fadeUp unique
 * pour garder une respiration cohérente d'un bloc à l'autre.
 */

import type { Variants } from "framer-motion";

/** Animation standard : entrée fade + translation verticale. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

/**
 * Conteneur stagger — les enfants motion.* qui déclarent
 * `variants={fadeUp}` seront joués en séquence.
 */
export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.05 },
  },
};

/** Options par défaut de useInView — déclenche une fois, légèrement en amont. */
export const inViewOptions = {
  once: true,
  margin: "-80px 0px -80px 0px",
} as const;
