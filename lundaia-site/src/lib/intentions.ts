/**
 * Lundaïa — générateur d'intention personnalisée
 *
 * Combine une couleur (8 possibilités) + 0 à 3 charms pour produire une
 * phrase "signature" affichée dans l'écran récap du configurateur et la
 * carte intention de la confirmation de commande.
 *
 * Le texte n'est pas figé : chaque combinaison produit une formulation
 * légèrement différente pour rester personnel sans tomber dans le générique.
 */

/** Intentions de base par couleur, au format "tourne avec tu/te…". */
const INTENTIONS_COULEUR: Record<string, string> = {
  terracotta: "ton ancrage profond",
  sable: "ta lumière intérieure",
  creme: "ta connexion au tout",
  sauge: "ton amour en expansion",
  or: "ton pouvoir créateur",
  lavande: "ton intuition éveillée",
  bleu: "ta voix authentique",
  rose: "ta douceur souveraine",
};

/** Formulations douces pour chaque charm, lisibles en lecture continue. */
const INTENTIONS_CHARM: Record<string, string> = {
  soleil: "la force du soleil",
  lune: "la sagesse de la lune",
  etoile: "la guidance des étoiles",
  lotus: "la pureté du lotus",
  plume: "la légèreté de la plume",
  oeil: "la protection de l'œil",
  infini: "le flux infini",
  coeur: "l'amour du cœur",
  ancre: "la stabilité de l'ancre",
  papillon: "la métamorphose du papillon",
  cristal: "la clarté du cristal",
  croissant: "la magie du croissant",
};

/**
 * Produit la phrase d'intention personnalisée.
 *
 * @param couleurId  identifiant de la couleur sélectionnée (ou null)
 * @param charmsIds  identifiants des charms dans l'ordre d'ajout (0-3)
 */
export function genererIntention(
  couleurId: string | null,
  charmsIds: string[],
): string {
  if (!couleurId) {
    return "Choisis d'abord ta couleur — le reste se révélera.";
  }

  const intentionCouleur =
    INTENTIONS_COULEUR[couleurId] ?? "ton intention";

  if (charmsIds.length === 0) {
    return `Ce bandana porte ${intentionCouleur}. Il te rappelle chaque matin qui tu es vraiment.`;
  }

  if (charmsIds.length === 1) {
    const c1 = INTENTIONS_CHARM[charmsIds[0]] ?? "ton charm";
    return `Avec ${intentionCouleur} et ${c1}, ce bandana compose ta signature énergétique du moment.`;
  }

  if (charmsIds.length === 2) {
    const c1 = INTENTIONS_CHARM[charmsIds[0]] ?? "ton premier charm";
    const c2 = INTENTIONS_CHARM[charmsIds[1]] ?? "ton second charm";
    return `${capitalize(intentionCouleur)}, ${c1} et ${c2} — trois forces qui s'alignent pour toi aujourd'hui.`;
  }

  // 3 charms
  const c1 = INTENTIONS_CHARM[charmsIds[0]] ?? "";
  const c2 = INTENTIONS_CHARM[charmsIds[1]] ?? "";
  const c3 = INTENTIONS_CHARM[charmsIds[2]] ?? "";
  return `${capitalize(intentionCouleur)}, ${c1}, ${c2} et ${c3} forment ensemble ton rituel unique. Porte-le comme une armure de lumière.`;
}

/** Helper interne — capitalise la première lettre d'une chaîne. */
function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}
