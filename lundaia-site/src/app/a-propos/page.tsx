"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { IMAGES } from "@/lib/images";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

const VALEURS = [
  {
    titre: "Fait main en France",
    corps: "Cousu à la main, un à un, dans notre atelier.",
  },
  {
    titre: "Matières naturelles",
    corps: "Coton poplin et voile, sourcés en Europe.",
  },
  {
    titre: "Intentionnel",
    corps: "Chaque détail a un sens. Rien n'est laissé au hasard.",
  },
] as const;

export default function AProposPage() {
  return (
    <>
      <Navbar />

      <main style={{ background: "#F7F2EA", paddingTop: 80 }}>
        <Hero />
        <SectionRobin />
        <SectionValeurs />
      </main>

      <Footer />
    </>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <header
      style={{
        background: "#F7F2EA",
        padding: "160px 0 80px",
        textAlign: "center",
      }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.p variants={fadeUp} className="section-label">
            Notre histoire
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-display italic text-charcoal"
            style={{
              fontSize: "clamp(48px, 7.2vw, 72px)",
              lineHeight: 1.0,
              fontWeight: 300,
              marginTop: 20,
              maxWidth: 880,
            }}
          >
            Fabriqué avec intention
          </motion.h1>
        </motion.div>
      </div>
    </header>
  );
}

/* ---------------- Section Robin ---------------- */

function SectionRobin() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);
  const [imgError, setImgError] = useState(false);

  return (
    <section
      ref={ref}
      style={{ background: "#F7F2EA", padding: "80px 0" }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          {/* Photo Robin (avec fallback placeholder sand) */}
          <motion.div variants={fadeUp}>
            <div
              className="relative overflow-hidden w-full"
              style={{
                height: 480,
                background: "#DDD0B8",
                borderRadius: 8,
                border: "0.5px solid rgba(26,18,8,0.08)",
              }}
            >
              {!imgError ? (
                <Image
                  src={IMAGES.lifestyle.atelier}
                  alt="Robin dans son atelier — lumière douce, mains au travail"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  onError={() => setImgError(true)}
                  style={{ objectFit: "cover", objectPosition: "center" }}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className="font-body font-light"
                    style={{
                      color: "#9B8070",
                      fontSize: 13,
                      letterSpacing: "0.05em",
                    }}
                  >
                    Photo · Robin
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Texte */}
          <div>
            <motion.h2
              variants={fadeUp}
              className="font-display italic text-charcoal"
              style={{
                fontSize: "clamp(28px, 3.6vw, 36px)",
                lineHeight: 1.1,
                fontWeight: 300,
              }}
            >
              Robin, fondatrice
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-body font-light"
              style={{
                color: "#9B8070",
                fontSize: 16,
                lineHeight: 1.9,
                marginTop: 24,
              }}
            >
              Lundaïa est née d&apos;une conviction&nbsp;: nos accessoires
              devraient nous rappeler qui nous sommes, pas seulement comment
              nous voulons paraître. J&apos;ai commencé à coudre ces bandanas
              pour moi — pour ancrer mes intentions du matin, pour porter mes
              affirmations tout au long de la journée.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="font-body font-light"
              style={{
                color: "#9B8070",
                fontSize: 16,
                lineHeight: 1.9,
                marginTop: 20,
              }}
            >
              Aujourd&apos;hui, chaque pièce est cousue à la main, dans mon
              atelier en France. Chaque couleur est choisie pour sa fréquence,
              chaque charm pour son symbole.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Section Valeurs ---------------- */

function SectionValeurs() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      style={{ background: "#F0E8D8", padding: "80px 0" }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display italic text-charcoal"
            style={{
              fontSize: "clamp(32px, 4.5vw, 48px)",
              lineHeight: 1.1,
              fontWeight: 300,
            }}
          >
            Nos engagements
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ marginTop: 64 }}
        >
          {VALEURS.map((v) => (
            <motion.article
              key={v.titre}
              variants={fadeUp}
              style={{
                borderTop: "2px solid #C26348",
                paddingTop: 24,
              }}
            >
              <h3
                className="font-display italic text-charcoal"
                style={{
                  fontSize: 24,
                  lineHeight: 1.15,
                  fontWeight: 400,
                }}
              >
                {v.titre}
              </h3>
              <p
                className="font-body font-light"
                style={{
                  color: "#9B8070",
                  fontSize: 15,
                  lineHeight: 1.8,
                  marginTop: 12,
                }}
              >
                {v.corps}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
