"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

const METRICS = [
  { valeur: "100%", label: "Fait main" },
  { valeur: "8", label: "Couleurs sacrées" },
  { valeur: "12", label: "Charms symboliques" },
] as const;

export default function Manifeste() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      className="w-full"
      style={{ background: "#FBF8F3", padding: "120px 0" }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mx-auto max-w-[640px] text-center"
        >
          <motion.p variants={fadeUp} className="section-label">
            Notre philosophie
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display font-medium text-charcoal whitespace-pre-line"
            style={{
              fontSize: "clamp(32px, 4.2vw, 44px)",
              lineHeight: 1.15,
              marginTop: 16,
            }}
          >
            {"Pas un accessoire.\nUn outil de transformation."}
          </motion.h2>

          {/* ---------- Chiffres clés ---------- */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center"
            style={{ gap: 0, marginTop: 48, marginBottom: 48 }}
          >
            {METRICS.map((m, idx) => (
              <div
                key={m.label}
                className="flex items-center"
              >
                <div className="flex flex-col items-center px-8">
                  <p
                    className="font-display font-light"
                    style={{
                      color: "#2C2420",
                      fontSize: 56,
                      lineHeight: 1,
                      fontWeight: 300,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {m.valeur}
                  </p>
                  <p
                    className="font-label uppercase"
                    style={{
                      color: "#9B8070",
                      fontSize: 10,
                      letterSpacing: "0.2em",
                      marginTop: 4,
                      fontWeight: 500,
                    }}
                  >
                    {m.label}
                  </p>
                </div>
                {idx < METRICS.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden sm:block"
                    style={{
                      width: "0.5px",
                      height: 56,
                      background: "#DDD0B8",
                    }}
                  />
                )}
              </div>
            ))}
          </motion.div>

          <motion.hr variants={fadeUp} className="divider-luxury" />

          <motion.p
            variants={fadeUp}
            className="font-body font-light text-muted"
            style={{
              fontSize: "17px",
              lineHeight: 1.9,
              marginTop: 40,
            }}
          >
            Chaque couleur porte une fréquence. Chaque charm, une intention.
            Ensemble, ils composent un rituel du quotidien — une façon de te
            rappeler qui tu es, et qui tu deviens.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
