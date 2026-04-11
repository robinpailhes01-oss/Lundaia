"use client";

import { motion } from "framer-motion";
import { FORMATS, TIER_LABEL, type FormatId } from "@/lib/data";
import { useConfigurateurStore } from "@/lib/store";
import { fadeUp, staggerParent } from "@/lib/motion";

export default function EtapeFormat() {
  const format = useConfigurateurStore((s) => s.format);
  const setFormat = useConfigurateurStore((s) => s.setFormat);
  const nextEtape = useConfigurateurStore((s) => s.nextEtape);

  const handleSelect = (id: FormatId) => {
    setFormat(id);
    // petite temporisation pour laisser voir la sélection avant la transition
    window.setTimeout(() => nextEtape(), 220);
  };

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
          lineHeight: 1.15,
          fontWeight: 300,
        }}
      >
        Quel format te correspond ?
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="font-body font-light text-muted"
        style={{
          fontSize: 16,
          lineHeight: 1.7,
          marginTop: 8,
          marginBottom: 48,
        }}
      >
        Choisis le support de ton intention.
      </motion.p>

      <motion.div
        variants={staggerParent}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {FORMATS.map((f) => {
          const isSelected = format === f.id;
          return (
            <motion.button
              key={f.id}
              type="button"
              onClick={() => handleSelect(f.id)}
              variants={fadeUp}
              whileHover={{
                borderColor: "#C26348",
                transition: { duration: 0.2 },
              }}
              animate={{
                scale: isSelected ? 1.01 : 1,
              }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="text-left"
              style={{
                border: isSelected
                  ? "1.5px solid #C26348"
                  : "0.5px solid #DDD0B8",
                borderRadius: 12,
                padding: 28,
                background: isSelected ? "rgba(194,99,72,0.03)" : "#FBF8F3",
                cursor: "pointer",
                transition: "border-color 0.25s ease, background 0.25s ease",
              }}
            >
              {/* Illustration */}
              <div
                className="flex items-center justify-center"
                style={{ height: 140, marginBottom: 20 }}
              >
                {f.id === "carre" ? <CarreIllus /> : <ReversibleIllus />}
              </div>

              <h3
                className="font-display italic text-charcoal"
                style={{ fontSize: 22, fontWeight: 400 }}
              >
                {f.nom}
              </h3>
              <p
                className="font-body font-light text-muted"
                style={{ fontSize: 14, marginTop: 6, lineHeight: 1.7 }}
              >
                {f.description}
              </p>

              <p
                className="font-body"
                style={{
                  color: "#C26348",
                  fontSize: 16,
                  fontWeight: 500,
                  marginTop: 12,
                }}
              >
                À partir de {f.prixMin}€
              </p>

              <div style={{ marginTop: 12 }}>
                <span className={`badge-${f.tier}`}>
                  {TIER_LABEL[f.tier]}
                </span>
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </motion.section>
  );
}

/* ------------------ Illustrations SVG ------------------ */

function CarreIllus() {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      aria-hidden
    >
      <rect
        x="20"
        y="20"
        width="80"
        height="80"
        rx="6"
        transform="rotate(45 60 60)"
        fill="#C26348"
        fillOpacity="0.18"
        stroke="#C26348"
        strokeOpacity="0.35"
        strokeWidth="0.5"
      />
    </svg>
  );
}

function ReversibleIllus() {
  return (
    <svg width="160" height="64" viewBox="0 0 160 64" aria-hidden>
      <rect
        x="10"
        y="12"
        width="140"
        height="40"
        rx="20"
        fill="#B8892A"
        fillOpacity="0.18"
        stroke="#B8892A"
        strokeOpacity="0.35"
        strokeWidth="0.5"
      />
      <line
        x1="80"
        y1="16"
        x2="80"
        y2="48"
        stroke="#B8892A"
        strokeOpacity="0.4"
        strokeWidth="0.5"
        strokeDasharray="2 3"
      />
    </svg>
  );
}
