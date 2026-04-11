"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CHARMS } from "@/lib/data";
import { MAX_CHARMS_SELECTION, useConfigurateurStore } from "@/lib/store";
import { fadeUp, staggerParent } from "@/lib/motion";
import BandanaPreview from "./BandanaPreview";

export default function EtapeCharms() {
  const couleurId = useConfigurateurStore((s) => s.couleurId);
  const charmsIds = useConfigurateurStore((s) => s.charmsIds);
  const addCharm = useConfigurateurStore((s) => s.addCharm);
  const removeCharm = useConfigurateurStore((s) => s.removeCharm);

  const selectionFull = charmsIds.length >= MAX_CHARMS_SELECTION;
  const progressPct = (charmsIds.length / MAX_CHARMS_SELECTION) * 100;

  const selectedCharms = charmsIds
    .map((id) => CHARMS.find((c) => c.id === id))
    .filter((c): c is (typeof CHARMS)[number] => Boolean(c));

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
        Choisis tes charms
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="font-body font-light text-muted"
        style={{ fontSize: 16, marginTop: 8 }}
      >
        Jusqu&apos;à 3 symboles qui composent ton histoire.
      </motion.p>

      {/* ---------- Preview bandana (drag & drop) ---------- */}
      <motion.div
        variants={fadeUp}
        className="flex justify-center"
        style={{ marginTop: 40 }}
      >
        <BandanaPreview
          couleurId={couleurId}
          charmsIds={charmsIds}
          size={260}
          showAffirmation={false}
          draggable
        />
      </motion.div>

      {/* ---------- Compteur + progression ---------- */}
      <motion.div variants={fadeUp} style={{ marginTop: 32, marginBottom: 32 }}>
        <p
          className="font-label uppercase"
          style={{
            color: "#9B8070",
            fontSize: 11,
            letterSpacing: "0.2em",
            fontWeight: 500,
          }}
        >
          {charmsIds.length}/{MAX_CHARMS_SELECTION} charms sélectionnés
        </p>
        <div
          style={{
            marginTop: 10,
            height: 2,
            background: "#DDD0B8",
            borderRadius: 1,
            overflow: "hidden",
            position: "relative",
          }}
        >
          <motion.div
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: 2,
              background: "#B8892A",
              borderRadius: 1,
            }}
          />
        </div>
      </motion.div>

      {/* ---------- Grille des charms ---------- */}
      <motion.div
        variants={staggerParent}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
      >
        {CHARMS.map((charm) => {
          const selected = charmsIds.includes(charm.id);
          const disabled = !selected && selectionFull;

          return (
            <motion.button
              key={charm.id}
              type="button"
              variants={fadeUp}
              disabled={disabled}
              onClick={() => {
                if (selected) removeCharm(charm.id);
                else if (!disabled) addCharm(charm.id);
              }}
              whileHover={
                disabled ? undefined : { scale: 1.02, borderColor: "#B8892A" }
              }
              transition={{ duration: 0.2 }}
              aria-pressed={selected}
              aria-label={charm.nom}
              className="text-left relative"
              style={{
                border: selected
                  ? "1.5px solid #B8892A"
                  : "0.5px solid #DDD0B8",
                borderRadius: 8,
                padding: 16,
                background: selected ? "rgba(184,137,42,0.03)" : "#FBF8F3",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.35 : 1,
                transition: "border-color 0.2s ease, background 0.2s ease",
              }}
            >
              {/* Badge "sélectionné" */}
              <AnimatePresence>
                {selected && (
                  <motion.span
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 22,
                    }}
                    className="absolute flex items-center justify-center font-label"
                    style={{
                      top: 10,
                      right: 10,
                      width: 18,
                      height: 18,
                      borderRadius: "9999px",
                      background: "#B8892A",
                      color: "#FFFFFF",
                      fontSize: 10,
                      fontWeight: 600,
                    }}
                  >
                    ✓
                  </motion.span>
                )}
              </AnimatePresence>

              <div
                className="flex items-center justify-center"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "9999px",
                  background: "rgba(221,208,184,0.22)",
                }}
              >
                <span
                  className="font-body"
                  style={{
                    color: "#2C2420",
                    fontSize: 20,
                    lineHeight: 1,
                  }}
                >
                  {charm.symbole}
                </span>
              </div>

              <p
                className="font-body"
                style={{
                  color: "#2C2420",
                  fontSize: 13,
                  fontWeight: 500,
                  marginTop: 12,
                }}
              >
                {charm.nom}
              </p>
              <p
                className="font-body font-light"
                style={{
                  color: "#9B8070",
                  fontSize: 11,
                  lineHeight: 1.4,
                  marginTop: 4,
                }}
              >
                {charm.signification}
              </p>
            </motion.button>
          );
        })}
      </motion.div>

      {/* ---------- Bloc "Tes intentions" ---------- */}
      <AnimatePresence>
        {selectedCharms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{
              background: "#FBF8F3",
              border: "0.5px solid #DDD0B8",
              borderRadius: 12,
              padding: 24,
              marginTop: 32,
            }}
          >
            <p
              className="font-label uppercase"
              style={{
                color: "#9B8070",
                fontSize: 11,
                letterSpacing: "0.25em",
                fontWeight: 500,
                marginBottom: 16,
              }}
            >
              Tes intentions
            </p>

            <div className="flex flex-col">
              {selectedCharms.map((charm, idx) => (
                <div
                  key={charm.id}
                  style={{
                    paddingBlock: 16,
                    borderTop:
                      idx === 0 ? "none" : "0.5px solid #DDD0B8",
                  }}
                >
                  <p
                    className="font-display italic"
                    style={{
                      color: "#2C2420",
                      fontSize: 18,
                      fontWeight: 400,
                    }}
                  >
                    {charm.nom}
                  </p>
                  <p
                    className="font-body font-light"
                    style={{
                      color: "#9B8070",
                      fontSize: 14,
                      lineHeight: 1.7,
                      marginTop: 4,
                    }}
                  >
                    {charm.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
