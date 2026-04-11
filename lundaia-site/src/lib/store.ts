/**
 * Lundaïa — configurateur store (Zustand)
 *
 * Pilote le parcours de création du bandana en 5 étapes :
 *   1. Format
 *   2. Couleur (chakra)
 *   3. Charms (jusqu'à 3)
 *   4. Récapitulatif
 *   5. Commande
 *
 * Règle tarifaire :
 *   0 charm  → Essentiel → 25 €
 *   1-2 charms → Signature → 39 €
 *   3 charms → Rituel    → 55 €
 *
 * Positions des charms :
 *   - exprimées en pourcentage (0-100) du container de preview
 *   - `charmPositions[charmId]` stocke la position du CENTRE
 *   - si absent, le composant utilise une position par défaut
 *     dérivée de l'ordre d'ajout (`DEFAULT_CHARM_POSITIONS`)
 */

import { create } from "zustand";
import type { FormatId, Tier } from "./data";

export type Etape = 1 | 2 | 3 | 4 | 5;

/** Alias local — source of truth côté données : `FormatId` dans data.ts. */
export type Format = FormatId;

export interface CharmPosition {
  x: number;
  y: number;
}

const MAX_CHARMS = 3;

/** Positions par défaut selon l'ordre d'apparition d'un charm. */
export const DEFAULT_CHARM_POSITIONS: readonly CharmPosition[] = [
  { x: 50, y: 15 }, // haut centre
  { x: 20, y: 50 }, // gauche milieu
  { x: 80, y: 50 }, // droite milieu
] as const;

export interface ConfigurateurState {
  /* ------ state ------ */
  etape: Etape;
  format: Format | null;
  couleurId: string | null;
  charmsIds: string[];
  charmPositions: Record<string, CharmPosition>;
  messageGadeau: string;

  /* ------ navigation ------ */
  setEtape: (etape: Etape) => void;
  nextEtape: () => void;
  prevEtape: () => void;

  /* ------ mutations ------ */
  setFormat: (format: Format) => void;
  setCouleur: (couleurId: string) => void;
  addCharm: (charmId: string) => void;
  removeCharm: (charmId: string) => void;
  setCharmPosition: (charmId: string, pos: CharmPosition) => void;
  setMessageGadeau: (message: string) => void;
  reset: () => void;

  /* ------ computed ------ */
  getTier: () => Tier;
  getPrix: () => number;
}

const clampEtape = (value: number): Etape => {
  if (value < 1) return 1;
  if (value > 5) return 5;
  return value as Etape;
};

const initialState = {
  etape: 1 as Etape,
  format: null as Format | null,
  couleurId: null as string | null,
  charmsIds: [] as string[],
  charmPositions: {} as Record<string, CharmPosition>,
  messageGadeau: "",
};

export const useConfigurateurStore = create<ConfigurateurState>((set, get) => ({
  ...initialState,

  /* ---------- navigation ---------- */
  setEtape: (etape) => set({ etape: clampEtape(etape) }),

  nextEtape: () =>
    set((state) => ({ etape: clampEtape(state.etape + 1) })),

  prevEtape: () =>
    set((state) => ({ etape: clampEtape(state.etape - 1) })),

  /* ---------- mutations ---------- */
  setFormat: (format) => set({ format }),

  setCouleur: (couleurId) => set({ couleurId }),

  addCharm: (charmId) =>
    set((state) => {
      if (state.charmsIds.includes(charmId)) return state;
      if (state.charmsIds.length >= MAX_CHARMS) return state;
      return { charmsIds: [...state.charmsIds, charmId] };
    }),

  removeCharm: (charmId) =>
    set((state) => {
      // On nettoie aussi la position pour éviter des entrées orphelines.
      const nextPositions: Record<string, CharmPosition> = {};
      for (const id of Object.keys(state.charmPositions)) {
        if (id !== charmId) nextPositions[id] = state.charmPositions[id];
      }
      return {
        charmsIds: state.charmsIds.filter((id) => id !== charmId),
        charmPositions: nextPositions,
      };
    }),

  setCharmPosition: (charmId, pos) =>
    set((state) => ({
      charmPositions: {
        ...state.charmPositions,
        [charmId]: {
          x: Math.max(0, Math.min(100, pos.x)),
          y: Math.max(0, Math.min(100, pos.y)),
        },
      },
    })),

  setMessageGadeau: (message) => set({ messageGadeau: message }),

  reset: () =>
    set({
      ...initialState,
      charmPositions: {},
    }),

  /* ---------- computed ---------- */
  getTier: () => {
    const count = get().charmsIds.length;
    if (count === 0) return "essentiel";
    if (count < 3) return "signature";
    return "rituel";
  },

  getPrix: () => {
    const count = get().charmsIds.length;
    if (count === 0) return 25;
    if (count < 3) return 39;
    return 55;
  },
}));

export const MAX_CHARMS_SELECTION = MAX_CHARMS;
