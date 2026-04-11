"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

const PASTILLES = [
  { nom: "Terracotta", hex: "#C26348" },
  { nom: "Sauge", hex: "#7D8F6E" },
  { nom: "Lavande", hex: "#9B8BB0" },
  { nom: "Or", hex: "#B8892A" },
] as const;

export default function UniversTeaser() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      className="w-full text-center"
      style={{ background: "#2C2420", padding: "120px 0" }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center"
        >
          {/* ---------- Titre ---------- */}
          <motion.h2
            variants={fadeUp}
            className="font-display italic whitespace-pre-line"
            style={{
              color: "#F7F2EA",
              fontSize: "clamp(36px, 5.8vw, 56px)",
              lineHeight: 1.1,
              fontWeight: 300,
            }}
          >
            {"Chaque couleur raconte\nune histoire."}
          </motion.h2>

          {/* ---------- Sous-titre ---------- */}
          <motion.p
            variants={fadeUp}
            className="font-label uppercase"
            style={{
              color: "#9B8070",
              fontSize: 11,
              letterSpacing: "0.2em",
              marginTop: 24,
            }}
          >
            Couleurs · Chakras · Astrologie · Intentions
          </motion.p>

          {/* ---------- Pastilles ---------- */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-start justify-center gap-6"
            style={{ marginTop: 56 }}
          >
            {PASTILLES.map((p) => (
              <motion.div
                key={p.nom}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "9999px",
                    background: p.hex,
                    boxShadow: "0 12px 30px -18px rgba(0,0,0,0.6)",
                  }}
                />
                <span
                  className="font-label uppercase"
                  style={{
                    color: "#9B8070",
                    fontSize: 10,
                    letterSpacing: "0.2em",
                    marginTop: 8,
                  }}
                >
                  {p.nom}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* ---------- CTA ---------- */}
          <motion.div variants={fadeUp} style={{ marginTop: 48 }}>
            <Link href="/univers" className="btn-outline-white">
              Explorer l&apos;univers →
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
