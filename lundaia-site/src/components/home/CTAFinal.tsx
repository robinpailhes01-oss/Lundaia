"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

export default function CTAFinal() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      className="w-full text-center"
      style={{ background: "#C26348", padding: "120px 0" }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display italic"
            style={{
              color: "#FBF8F3",
              fontSize: "clamp(48px, 9vw, 80px)",
              lineHeight: 1.0,
              letterSpacing: "-0.01em",
              fontWeight: 300,
            }}
          >
            Ton bandana t&apos;attend.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-body font-light"
            style={{
              color: "rgba(251, 248, 243, 0.75)",
              fontSize: 20,
              lineHeight: 1.7,
              marginTop: 24,
            }}
          >
            Fait main. Chargé de sens. Rien que pour toi.
          </motion.p>

          <motion.div variants={fadeUp} style={{ marginTop: 48 }}>
            <Link href="/configurateur" className="cta-final-btn">
              Personnaliser maintenant
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .cta-final-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #FFFFFF;
          color: #C26348;
          font-family: var(--font-label);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 18px 48px;
          border-radius: 2px;
          border: 0.5px solid #FFFFFF;
          transition: background 0.3s ease, transform 0.3s ease;
        }
        .cta-final-btn:hover {
          background: #F7F2EA;
          transform: translateY(-1px);
        }
      `}</style>
    </section>
  );
}
