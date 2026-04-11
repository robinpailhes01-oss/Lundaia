"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeUp, staggerParent } from "@/lib/motion";

export default function ConfirmationPage() {
  return (
    <>
      <Navbar />

      <main
        className="text-center"
        style={{
          background: "#F7F2EA",
          paddingTop: 120,
          paddingBottom: 160,
          minHeight: "100vh",
        }}
      >
        <div className="container-luxury">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center"
          >
            {/* Symbole */}
            <motion.span
              variants={fadeUp}
              className="font-display"
              style={{
                color: "#B8892A",
                fontSize: 80,
                lineHeight: 1,
                fontWeight: 400,
              }}
              aria-hidden
            >
              ✦
            </motion.span>

            {/* Titre */}
            <motion.h1
              variants={fadeUp}
              className="font-display italic text-charcoal"
              style={{
                fontSize: "clamp(44px, 7vw, 64px)",
                lineHeight: 1.05,
                fontWeight: 300,
                marginTop: 32,
                maxWidth: 760,
              }}
            >
              Ton bandana est en chemin.
            </motion.h1>

            {/* Sous-titre */}
            <motion.p
              variants={fadeUp}
              className="font-body font-light"
              style={{
                color: "#9B8070",
                fontSize: 18,
                lineHeight: 1.7,
                marginTop: 16,
                maxWidth: 600,
              }}
            >
              Merci pour ta commande. On te prépare quelque chose de spécial.
            </motion.p>

            {/* Encadré intention */}
            <motion.div
              variants={fadeUp}
              style={{
                marginTop: 48,
                maxWidth: 560,
                width: "100%",
                background: "rgba(194,99,72,0.03)",
                border: "0.5px solid rgba(194,99,72,0.27)",
                borderRadius: 16,
                padding: 32,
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
                Ton intention
              </p>
              <p
                className="font-display italic"
                style={{
                  color: "#C26348",
                  fontSize: 20,
                  lineHeight: 1.8,
                  marginTop: 12,
                  fontWeight: 400,
                }}
              >
                « Porte ce bandana comme un rappel quotidien de qui tu es et
                de ce vers quoi tu te diriges. »
              </p>
            </motion.div>

            {/* Délais */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-center"
              style={{ marginTop: 40 }}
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
                Fabriqué à la main sous 5 à 7 jours ouvrés
              </p>
              <p
                className="font-label uppercase"
                style={{
                  color: "#9B8070",
                  fontSize: 11,
                  letterSpacing: "0.25em",
                  fontWeight: 500,
                  marginTop: 8,
                }}
              >
                Livraison offerte en France
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUp} style={{ marginTop: 40 }}>
              <Link href="/collection" className="btn-outline">
                Explorer la collection
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
