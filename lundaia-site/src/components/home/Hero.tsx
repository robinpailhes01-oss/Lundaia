"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "@/lib/motion";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-cream">
      {/* Décor — carré terra 500px rotaté, ultra discret */}
      <div
        aria-hidden
        className="pointer-events-none absolute z-0 h-[500px] w-[500px] rotate-45 bottom-[-100px] right-[-100px]"
        style={{ background: "#C26348", opacity: 0.04 }}
      />

      <div className="container-luxury relative z-10 h-full flex flex-col items-center justify-center text-center">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* --- Ligne 1 — Label collection --- */}
          <motion.p
            variants={fadeUp}
            className="font-label text-[11px] font-medium uppercase text-muted"
            style={{ letterSpacing: "0.25em", marginBottom: 32 }}
          >
            Collection Solstice — SS26
          </motion.p>

          {/* --- Ligne 2 — Titre --- */}
          <motion.h1
            variants={fadeUp}
            className="font-display italic font-light text-charcoal"
            style={{
              fontSize: "clamp(48px, 9vw, 80px)",
              lineHeight: 1.0,
              letterSpacing: "-0.01em",
            }}
          >
            Porte ton intention.
          </motion.h1>

          {/* --- Ligne 3 — Sous-titre --- */}
          <motion.p
            variants={fadeUp}
            className="font-body font-light text-muted max-w-xl"
            style={{
              fontSize: "clamp(16px, 1.6vw, 20px)",
              lineHeight: 1.7,
              marginTop: 24,
            }}
          >
            Des bandanas faits main, chargés de sens.
          </motion.p>

          {/* --- Boutons --- */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-8"
            style={{ marginTop: 48 }}
          >
            <Link href="/configurateur" className="btn-primary">
              Créer mon bandana
            </Link>
            <Link href="/collection" className="link-ghost">
              Découvrir la collection →
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
