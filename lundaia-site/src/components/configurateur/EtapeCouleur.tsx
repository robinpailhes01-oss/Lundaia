"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CHAKRAS_LIST,
  COULEURS,
  SIGNES,
  getCouleur,
  getCouleursByChakra,
  getCouleursBySigne,
} from "@/lib/data";
import { useConfigurateurStore } from "@/lib/store";
import { fadeUp, staggerParent } from "@/lib/motion";

type Tab = "couleur" | "chakra" | "signe";

const TABS: { id: Tab; label: string }[] = [
  { id: "couleur", label: "Couleur" },
  { id: "chakra", label: "Chakra" },
  { id: "signe", label: "Signe" },
];

export default function EtapeCouleur() {
  const couleurId = useConfigurateurStore((s) => s.couleurId);
  const setCouleur = useConfigurateurStore((s) => s.setCouleur);

  const [tab, setTab] = useState<Tab>("couleur");
  const [signeFiltre, setSigneFiltre] = useState<string | null>(null);

  const couleurActive = couleurId ? getCouleur(couleurId) : undefined;

  const couleursCompatibles = useMemo(
    () => (signeFiltre ? getCouleursBySigne(signeFiltre) : COULEURS),
    [signeFiltre],
  );

  return (
    <motion.section
      variants={staggerParent}
      initial="hidden"
      animate="visible"
    >
      <motion.h2
        variants={fadeUp}
        className="font-display italic text-charcoal"
        style={{
          fontSize: "clamp(28px, 3.6vw, 36px)",
          fontWeight: 300,
          lineHeight: 1.15,
        }}
      >
        Quelle couleur te parle ?
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="font-body font-light text-muted"
        style={{ fontSize: 16, marginTop: 8, marginBottom: 32 }}
      >
        Chaque teinte porte une fréquence unique.
      </motion.p>

      {/* ---------- Onglets ---------- */}
      <motion.div
        variants={fadeUp}
        className="flex flex-wrap gap-3"
        role="tablist"
        aria-label="Mode de sélection"
      >
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className="font-label uppercase"
              style={{
                padding: "8px 20px",
                borderRadius: 2,
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.2em",
                background: active ? "#2C2420" : "transparent",
                color: active ? "#F7F2EA" : "#9B8070",
                border: active ? "0.5px solid #2C2420" : "0.5px solid #DDD0B8",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {t.label}
            </button>
          );
        })}
      </motion.div>

      {/* ---------- Contenu d'onglet ---------- */}
      <AnimatePresence mode="wait">
        {tab === "couleur" && (
          <motion.div
            key="tab-couleur"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div
              className="grid grid-cols-4 sm:grid-cols-4 gap-4"
              style={{ marginTop: 32 }}
            >
              {COULEURS.map((c) => (
                <SwatchTile
                  key={c.id}
                  nom={c.nom}
                  hex={c.hex}
                  chakraShort={
                    CHAKRAS_LIST.find((k) => k.nom === c.chakra)?.sousTitre ??
                    c.chakra
                  }
                  selected={couleurId === c.id}
                  onClick={() => setCouleur(c.id)}
                />
              ))}
            </div>

            {/* Bloc info chakra associé */}
            <AnimatePresence>
              {couleurActive && (
                <motion.div
                  key={couleurActive.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  style={{
                    background: "rgba(194,99,72,0.03)",
                    borderLeft: "3px solid #C26348",
                    borderRadius: "0 8px 8px 0",
                    padding: 20,
                    marginTop: 24,
                  }}
                >
                  <p
                    className="font-label uppercase"
                    style={{
                      color: "#9B8070",
                      fontSize: 10,
                      letterSpacing: "0.25em",
                      fontWeight: 500,
                    }}
                  >
                    Chakra associé
                  </p>
                  <p
                    className="font-display italic"
                    style={{
                      color: "#2C2420",
                      fontSize: 22,
                      marginTop: 6,
                      fontWeight: 400,
                    }}
                  >
                    {couleurActive.chakra}
                  </p>
                  <p
                    className="font-body font-light"
                    style={{
                      color: "#9B8070",
                      fontSize: 14,
                      marginTop: 4,
                      lineHeight: 1.7,
                    }}
                  >
                    {couleurActive.chakraDesc}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {tab === "chakra" && (
          <motion.div
            key="tab-chakra"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
            style={{ marginTop: 32 }}
          >
            {CHAKRAS_LIST.map((chakra) => {
              const couleursDuChakra = getCouleursByChakra(chakra.nom);
              const selected = couleursDuChakra.some(
                (c) => c.id === couleurId,
              );
              return (
                <div
                  key={chakra.nom}
                  className="flex flex-col"
                  style={{
                    padding: 20,
                    borderRadius: 12,
                    border: selected
                      ? "1.5px solid #C26348"
                      : "0.5px solid #DDD0B8",
                    background: selected ? "rgba(194,99,72,0.04)" : "#FBF8F3",
                    transition: "all 0.25s ease",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "9999px",
                        background: chakra.principal,
                        border: "0.5px solid rgba(26,18,8,0.08)",
                      }}
                    />
                    <div>
                      <p
                        className="font-display italic"
                        style={{
                          color: "#2C2420",
                          fontSize: 18,
                          lineHeight: 1,
                          fontWeight: 400,
                        }}
                      >
                        {chakra.nom}
                      </p>
                      <p
                        className="font-label uppercase"
                        style={{
                          color: "#9B8070",
                          fontSize: 9,
                          letterSpacing: "0.2em",
                          marginTop: 3,
                        }}
                      >
                        {chakra.sousTitre}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex flex-wrap gap-2"
                    style={{ marginTop: 16 }}
                  >
                    {couleursDuChakra.map((c) => {
                      const isSel = couleurId === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setCouleur(c.id)}
                          aria-label={`Choisir ${c.nom}`}
                          className="relative"
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: "9999px",
                            background: c.hex,
                            border: "0.5px solid rgba(26,18,8,0.1)",
                            outline: isSel ? "2px solid #B8892A" : "none",
                            outlineOffset: 2,
                            cursor: "pointer",
                            transition: "transform 0.2s ease",
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {tab === "signe" && (
          <motion.div
            key="tab-signe"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ marginTop: 32 }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {SIGNES.map((signe) => {
                const active = signeFiltre === signe;
                const rec = getCouleursBySigne(signe);
                return (
                  <button
                    key={signe}
                    type="button"
                    onClick={() =>
                      setSigneFiltre(active ? null : signe)
                    }
                    className="text-left"
                    style={{
                      padding: 14,
                      borderRadius: 10,
                      border: active
                        ? "1.5px solid #C26348"
                        : "0.5px solid #DDD0B8",
                      background: active
                        ? "rgba(194,99,72,0.05)"
                        : "#FBF8F3",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <p
                      className="font-label uppercase"
                      style={{
                        color: "#2C2420",
                        fontSize: 12,
                        letterSpacing: "0.18em",
                        fontWeight: 500,
                      }}
                    >
                      {signe}
                    </p>
                    <div
                      className="flex gap-1.5"
                      style={{ marginTop: 10 }}
                    >
                      {rec.map((c) => (
                        <span
                          key={c.id}
                          aria-hidden
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: "9999px",
                            background: c.hex,
                            border: "0.5px solid rgba(26,18,8,0.1)",
                          }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {signeFiltre && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                style={{ marginTop: 32 }}
              >
                <p
                  className="font-label uppercase"
                  style={{
                    color: "#9B8070",
                    fontSize: 10,
                    letterSpacing: "0.25em",
                  }}
                >
                  Couleurs compatibles — {signeFiltre}
                </p>
                <div
                  className="grid grid-cols-4 gap-4"
                  style={{ marginTop: 16 }}
                >
                  {couleursCompatibles.map((c) => (
                    <SwatchTile
                      key={c.id}
                      nom={c.nom}
                      hex={c.hex}
                      chakraShort={
                        CHAKRAS_LIST.find((k) => k.nom === c.chakra)
                          ?.sousTitre ?? c.chakra
                      }
                      selected={couleurId === c.id}
                      onClick={() => setCouleur(c.id)}
                      highlight
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */

function SwatchTile({
  nom,
  hex,
  chakraShort,
  selected,
  highlight,
  onClick,
}: {
  nom: string;
  hex: string;
  chakraShort: string;
  selected: boolean;
  highlight?: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      whileHover={{ scale: selected ? 1.12 : 1.06 }}
      animate={{ scale: selected ? 1.12 : 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="relative flex flex-col items-center"
      aria-pressed={selected}
      aria-label={`Choisir ${nom}`}
      style={{ background: "transparent", border: 0, cursor: "pointer" }}
    >
      {/* Tooltip flottant — apparaît au hover / focus */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="tooltip"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute pointer-events-none z-20"
            style={{
              bottom: "calc(100% + 10px)",
              left: "50%",
              transform: "translateX(-50%)",
              background: "#2C2420",
              color: "#F7F2EA",
              padding: "10px 14px",
              borderRadius: 6,
              whiteSpace: "nowrap",
              boxShadow: "0 12px 30px -12px rgba(26,18,8,0.45)",
            }}
          >
            <p
              className="font-display italic"
              style={{ fontSize: 16, lineHeight: 1.15, fontWeight: 400 }}
            >
              {nom}
            </p>
            <p
              className="font-label uppercase"
              style={{
                fontSize: 10,
                letterSpacing: "0.2em",
                marginTop: 2,
                color: "#DDD0B8",
                fontWeight: 500,
              }}
            >
              {chakraShort}
            </p>
            <span
              aria-hidden
              style={{
                position: "absolute",
                top: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                width: 0,
                height: 0,
                borderLeft: "5px solid transparent",
                borderRight: "5px solid transparent",
                borderTop: "5px solid #2C2420",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "9999px",
          background: hex,
          boxShadow: selected
            ? "0 0 0 2px #F7F2EA, 0 0 0 5px #B8892A"
            : highlight
              ? "0 0 0 1px rgba(184,137,42,0.45)"
              : "0 8px 22px -14px rgba(26,18,8,0.35)",
          border: "0.5px solid rgba(26,18,8,0.08)",
          transition: "box-shadow 0.25s ease",
        }}
      />
      <p
        className="font-body"
        style={{
          color: "#2C2420",
          fontSize: 12,
          marginTop: 8,
          textAlign: "center",
        }}
      >
        {nom}
      </p>
      <p
        className="font-label uppercase"
        style={{
          color: "#9B8070",
          fontSize: 9,
          letterSpacing: "0.18em",
          textAlign: "center",
          marginTop: 2,
        }}
      >
        {chakraShort}
      </p>
    </motion.button>
  );
}
