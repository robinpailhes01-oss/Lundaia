"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

const ETAPES = [
  {
    numero: "01",
    titre: "Choisis ta couleur",
    corps:
      "Laisse-toi guider par la fréquence qui résonne en toi aujourd'hui. Chaque couleur parle à un chakra, chaque chakra à une partie de toi.",
  },
  {
    numero: "02",
    titre: "Sélectionne tes charms",
    corps:
      "Un à trois symboles qui te représentent. Ensemble, ils composent ton histoire personnelle portée au quotidien.",
  },
  {
    numero: "03",
    titre: "Reçois ta création",
    corps:
      "Fabriqué à la main en France, livré avec une carte intention personnalisée. Rien que pour toi.",
  },
] as const;

export default function Processus() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      className="w-full"
      style={{ background: "#FBF8F3", padding: "120px 0" }}
    >
      <div className="container-luxury">
        {/* ---------- Header ---------- */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="section-label">
            Comment ça marche
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display italic text-charcoal"
            style={{
              fontSize: "clamp(36px, 5vw, 52px)",
              lineHeight: 1.1,
              marginTop: 12,
            }}
          >
            En trois intentions
          </motion.h2>
        </motion.div>

        {/* ---------- 3 colonnes ---------- */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
          style={{ marginTop: 80 }}
        >
          {ETAPES.map((etape) => (
            <motion.div
              key={etape.numero}
              variants={fadeUp}
              className="flex flex-col"
            >
              <span
                className="font-display font-light"
                style={{
                  fontSize: 96,
                  lineHeight: 1,
                  color: "#DDD0B8",
                  letterSpacing: "-0.03em",
                }}
              >
                {etape.numero}
              </span>

              <h3
                className="font-display text-charcoal"
                style={{
                  fontSize: 24,
                  fontWeight: 500,
                  lineHeight: 1.2,
                  marginTop: 16,
                }}
              >
                {etape.titre}
              </h3>

              <p
                className="font-body font-light text-muted"
                style={{
                  fontSize: 15,
                  lineHeight: 1.8,
                  marginTop: 12,
                }}
              >
                {etape.corps}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
