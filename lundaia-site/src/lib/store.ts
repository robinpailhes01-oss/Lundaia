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
 */

import { create } from "zustand";
import type { FormatId, Tier } from "./data";

export type Etape = 1 | 2 | 3 | 4 | 5;

/** Alias local — source of truth côté données : `FormatId` dans data.ts. */
export type Format = FormatId;

const MAX_CHARMS = 3;

export interface ConfigurateurState {
  /* ------ state ------ */
  etape: Etape;
  format: Format | null;
  couleurId: string | null;
  charmsIds: string[];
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
    set((state) => ({
      charmsIds: state.charmsIds.filter((id) => id !== charmId),
    })),

  setMessageGadeau: (message) => set({ messageGadeau: message }),

  reset: () => set({ ...initialState }),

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
