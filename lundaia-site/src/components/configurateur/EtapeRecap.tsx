"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CHARMS,
  TIER_LABEL,
  getCouleur,
  getFormat,
} from "@/lib/data";
import { genererIntention } from "@/lib/intentions";
import { useConfigurateurStore } from "@/lib/store";
import { fadeUp, staggerParent } from "@/lib/motion";
import BandanaPreview from "./BandanaPreview";

export default function EtapeRecap() {
  const format = useConfigurateurStore((s) => s.format);
  const couleurId = useConfigurateurStore((s) => s.couleurId);
  const charmsIds = useConfigurateurStore((s) => s.charmsIds);
  const messageGadeau = useConfigurateurStore((s) => s.messageGadeau);
  const setMessageGadeau = useConfigurateurStore((s) => s.setMessageGadeau);
  const getTier = useConfigurateurStore((s) => s.getTier);
  const getPrix = useConfigurateurStore((s) => s.getPrix);

  const couleur = couleurId ? getCouleur(couleurId) : undefined;
  const formatData = getFormat(format);
  const tier = getTier();
  const prix = getPrix();

  const selectedCharms = charmsIds
    .map((id) => CHARMS.find((c) => c.id === id))
    .filter((c): c is (typeof CHARMS)[number] => Boolean(c));

  const [giftOpen, setGiftOpen] = useState(messageGadeau.length > 0);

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
        Ta création, en un souffle.
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="font-body font-light text-muted"
        style={{ fontSize: 16, marginTop: 8 }}
      >
        Un dernier regard avant de lui donner vie.
      </motion.p>

      {/* ---------- Grand preview ---------- */}
      <motion.div
        variants={fadeUp}
        className="flex justify-center"
        style={{ marginTop: 40 }}
      >
        <BandanaPreview
          couleurId={couleurId}
          charmsIds={charmsIds}
          size={320}
          draggable
        />
      </motion.div>

      {/* ---------- Sections récap ---------- */}
      <motion.div
        variants={staggerParent}
        className="flex flex-col gap-8"
        style={{ marginTop: 40 }}
      >
        <RecapSection label="Ton bandana" variants={fadeUp}>
          <p
            className="font-display italic"
            style={{ color: "#2C2420", fontSize: 24, fontWeight: 400 }}
          >
            {formatData?.nom ?? "—"}
          </p>
        </RecapSection>

        <RecapSection label="Couleur & chakra" variants={fadeUp}>
          {couleur ? (
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                style={{
                  width: 20,
                  height: 20,
                  background: couleur.hex,
                  border: "0.5px solid rgba(26,18,8,0.1)",
                  borderRadius: 2,
                }}
              />
              <div>
                <p
                  className="font-display italic"
                  style={{
                    color: "#2C2420",
                    fontSize: 22,
                    lineHeight: 1.1,
                    fontWeight: 400,
                  }}
                >
                  {couleur.nom}
                </p>
                <p
                  className="font-label uppercase"
                  style={{
                    color: "#9B8070",
                    fontSize: 11,
                    letterSpacing: "0.2em",
                    marginTop: 2,
                  }}
                >
                  {couleur.chakra}
                </p>
              </div>
            </div>
          ) : (
            <p className="font-body font-light text-muted">—</p>
          )}
        </RecapSection>

        <RecapSection label="Tes charms" variants={fadeUp}>
          {selectedCharms.length > 0 ? (
            <div className="flex flex-wrap items-center gap-4">
              {selectedCharms.map((charm) => (
                <div
                  key={charm.id}
                  className="flex items-center gap-2"
                >
                  <span
                    className="flex items-center justify-center font-body"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "9999px",
                      background: "#DDD0B8",
                      color: "#2C2420",
                      fontSize: 16,
                    }}
                  >
                    {charm.symbole}
                  </span>
                  <span
                    className="font-body"
                    style={{ color: "#2C2420", fontSize: 12 }}
                  >
                    {charm.nom}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-body font-light text-muted">
              Bandana uni — sans charm.
            </p>
          )}
        </RecapSection>
      </motion.div>

      {/* ---------- Intention personnalisée (dynamique) ---------- */}
      <motion.div
        variants={fadeUp}
        style={{
          marginTop: 32,
          padding: 24,
          borderLeft: "3px solid #C26348",
          borderRadius: "0 12px 12px 0",
          background: "rgba(194,99,72,0.03)",
          minHeight: 140,
        }}
      >
        <p
          className="font-label uppercase"
          style={{
            color: "#9B8070",
            fontSize: 11,
            letterSpacing: "0.25em",
            fontWeight: 500,
          }}
        >
          Ton intention personnalisée
        </p>

        <AnimatePresence mode="wait">
          <motion.p
            key={`${couleurId ?? "no-couleur"}-${charmsIds.join("-")}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="font-display italic"
            style={{
              color: "#C26348",
              fontSize: 20,
              lineHeight: 1.8,
              marginTop: 12,
              fontWeight: 400,
            }}
          >
            {genererIntention(couleurId, charmsIds)}
          </motion.p>
        </AnimatePresence>
      </motion.div>

      {/* ---------- Prix ---------- */}
      <motion.div
        variants={fadeUp}
        className="flex items-end justify-between gap-4"
        style={{
          borderTop: "0.5px solid #DDD0B8",
          marginTop: 32,
          paddingTop: 24,
        }}
      >
        <span className={`badge-${tier}`}>{TIER_LABEL[tier]}</span>
        <div className="flex items-baseline gap-2">
          <p
            className="font-display"
            style={{
              color: "#2C2420",
              fontSize: 56,
              lineHeight: 1,
              fontWeight: 400,
            }}
          >
            {prix}€
          </p>
          <p
            className="font-body font-light"
            style={{ color: "#9B8070", fontSize: 14 }}
          >
            /pièce
          </p>
        </div>
      </motion.div>

      {/* ---------- Message cadeau ---------- */}
      <motion.div variants={fadeUp} style={{ marginTop: 32 }}>
        <label
          className="flex items-center gap-3 cursor-pointer"
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            fontSize: 14,
            color: "#2C2420",
          }}
        >
          <input
            type="checkbox"
            checked={giftOpen}
            onChange={(e) => {
              setGiftOpen(e.target.checked);
              if (!e.target.checked) setMessageGadeau("");
            }}
            style={{
              accentColor: "#C26348",
              width: 16,
              height: 16,
              cursor: "pointer",
            }}
          />
          Ajouter un message cadeau
        </label>

        <AnimatePresence>
          {giftOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              style={{ overflow: "hidden" }}
            >
              <textarea
                value={messageGadeau}
                onChange={(e) => setMessageGadeau(e.target.value)}
                placeholder="Ton message personnel..."
                rows={3}
                className="font-body font-light w-full"
                style={{
                  marginTop: 12,
                  padding: 12,
                  border: "0.5px solid #DDD0B8",
                  borderRadius: 8,
                  background: "#FBF8F3",
                  color: "#2C2420",
                  fontSize: 14,
                  resize: "vertical",
                  outline: "none",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */

function RecapSection({
  label,
  children,
  variants,
}: {
  label: string;
  children: React.ReactNode;
  variants?: React.ComponentProps<typeof motion.div>["variants"];
}) {
  return (
    <motion.div variants={variants}>
      <p
        className="font-label uppercase"
        style={{
          color: "#9B8070",
          fontSize: 10,
          letterSpacing: "0.25em",
          fontWeight: 500,
        }}
      >
        {label}
      </p>
      <div style={{ marginTop: 10 }}>{children}</div>
    </motion.div>
  );
}
