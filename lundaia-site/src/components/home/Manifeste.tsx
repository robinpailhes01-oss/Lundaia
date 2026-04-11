"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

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
