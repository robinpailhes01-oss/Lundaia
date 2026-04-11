"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CHAKRAS_LIST, CHARMS, COULEURS, getCouleursByChakra } from "@/lib/data";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

export default function UniversPage() {
  return (
    <>
      <Navbar />

      <main style={{ background: "#2C2420", paddingTop: 80 }}>
        <Hero />
        <SectionCouleurs />
        <SectionChakras />
        <SectionCharms />
      </main>

      <Footer />
    </>
  );
}

/* ================================================================
 *  HERO — fond #2C2420
 * ================================================================ */

function Hero() {
  return (
    <header
      style={{
        background: "#2C2420",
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
          <motion.p
            variants={fadeUp}
            className="font-label uppercase"
            style={{
              color: "#9B8070",
              fontSize: 11,
              letterSpacing: "0.25em",
              fontWeight: 500,
            }}
          >
            L&apos;univers Lundaïa
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-display italic"
            style={{
              color: "#F7F2EA",
              fontSize: "clamp(48px, 8vw, 80px)",
              lineHeight: 1.0,
              fontWeight: 300,
              marginTop: 20,
              maxWidth: 900,
            }}
          >
            La science des intentions
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="font-body font-light"
            style={{
              color: "#9B8070",
              fontSize: 20,
              lineHeight: 1.7,
              marginTop: 24,
              maxWidth: 640,
            }}
          >
            Derrière chaque couleur, une fréquence. Derrière chaque charm,
            un symbole.
          </motion.p>
        </motion.div>
      </div>
    </header>
  );
}

/* ================================================================
 *  SECTION 1 — Les couleurs (fond cream)
 * ================================================================ */

function SectionCouleurs() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      style={{ background: "#F7F2EA", padding: "120px 0" }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="section-label">
            La palette
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display italic text-charcoal"
            style={{
              fontSize: "clamp(36px, 5vw, 52px)",
              lineHeight: 1.1,
              marginTop: 12,
              fontWeight: 300,
            }}
          >
            Les couleurs
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          style={{ marginTop: 64 }}
        >
          {COULEURS.map((c) => (
            <motion.article
              key={c.id}
              variants={fadeUp}
              className="flex flex-col overflow-hidden"
              style={{
                background: "#FBF8F3",
                border: "0.5px solid #DDD0B8",
                borderRadius: 12,
              }}
            >
              {/* Bande couleur */}
              <div
                aria-hidden
                style={{
                  height: 80,
                  background: c.hex,
                  borderBottom: "0.5px solid rgba(26,18,8,0.08)",
                }}
              />
              <div className="flex flex-col" style={{ padding: 20 }}>
                <h3
                  className="font-display italic text-charcoal"
                  style={{ fontSize: 22, lineHeight: 1.1, fontWeight: 400 }}
                >
                  {c.nom}
                </h3>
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
                  {c.chakra}
                </p>
                <p
                  className="font-display italic"
                  style={{
                    color: "#C26348",
                    fontSize: 15,
                    lineHeight: 1.6,
                    marginTop: 12,
                    fontWeight: 400,
                  }}
                >
                  « {c.affirmation} »
                </p>
                <p
                  className="font-body font-light"
                  style={{
                    color: "#9B8070",
                    fontSize: 13,
                    lineHeight: 1.7,
                    marginTop: 8,
                  }}
                >
                  {c.chakraDesc}
                </p>
                <div
                  className="flex flex-wrap gap-1.5"
                  style={{ marginTop: 12 }}
                >
                  {c.signes.map((signe) => (
                    <span
                      key={signe}
                      className="font-label uppercase"
                      style={{
                        fontSize: 9,
                        letterSpacing: "0.2em",
                        border: "0.5px solid #DDD0B8",
                        color: "#9B8070",
                        borderRadius: 2,
                        padding: "3px 8px",
                        fontWeight: 500,
                      }}
                    >
                      {signe}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ================================================================
 *  SECTION 2 — Les chakras (fond #1A1208)
 * ================================================================ */

const CHAKRAS_FULL = [
  {
    num: "01",
    nom: "Racine",
    sanscrit: "Muladhara",
    description:
      "L'ancrage, la sécurité, le lien à la terre. Ce qui te fait tenir debout.",
  },
  {
    num: "02",
    nom: "Sacré",
    sanscrit: "Svadhisthana",
    description:
      "La créativité, le plaisir, la sensualité. Ce qui te fait vibrer.",
  },
  {
    num: "03",
    nom: "Plexus solaire",
    sanscrit: "Manipura",
    description:
      "Le feu intérieur, la volonté, la confiance. Ce qui te fait agir.",
  },
  {
    num: "04",
    nom: "Cœur",
    sanscrit: "Anahata",
    description:
      "L'amour, la compassion, la tendresse. Ce qui te fait aimer.",
  },
  {
    num: "05",
    nom: "Gorge",
    sanscrit: "Vishuddha",
    description:
      "L'expression, la vérité, la voix. Ce qui te fait parler juste.",
  },
  {
    num: "06",
    nom: "Troisième œil",
    sanscrit: "Ajna",
    description:
      "L'intuition, la clarté, la vision intérieure. Ce qui te guide.",
  },
  {
    num: "07",
    nom: "Couronne",
    sanscrit: "Sahasrara",
    description:
      "La connexion au plus grand, la lumière, l'infini. Ce qui t'élève.",
  },
];

function SectionChakras() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      style={{ background: "#1A1208", padding: "120px 0" }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center"
        >
          <motion.p
            variants={fadeUp}
            className="font-label uppercase"
            style={{
              color: "#9B8070",
              fontSize: 10,
              letterSpacing: "0.25em",
              fontWeight: 500,
            }}
          >
            Les 7 portes
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display italic"
            style={{
              color: "#F7F2EA",
              fontSize: "clamp(36px, 5vw, 52px)",
              lineHeight: 1.1,
              marginTop: 12,
              fontWeight: 300,
            }}
          >
            Les 7 chakras
          </motion.h2>
        </motion.div>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col"
          style={{ marginTop: 64, maxWidth: 900, marginInline: "auto" }}
        >
          {CHAKRAS_FULL.map((ch, idx) => {
            const lundaiaCouleurs = getCouleursByChakra(ch.sanscrit);
            const isLast = idx === CHAKRAS_FULL.length - 1;
            return (
              <motion.li
                key={ch.num}
                variants={fadeUp}
                className="grid grid-cols-[64px_1fr_auto] items-center gap-6"
                style={{
                  padding: "32px 0",
                  borderBottom: isLast
                    ? "none"
                    : "0.5px solid #2C2420",
                }}
              >
                <span
                  className="font-display"
                  style={{
                    color: "#9B8070",
                    fontSize: 40,
                    lineHeight: 1,
                    fontWeight: 300,
                  }}
                >
                  {ch.num}
                </span>
                <div>
                  <p
                    className="font-display italic"
                    style={{
                      color: "#F7F2EA",
                      fontSize: 26,
                      lineHeight: 1.15,
                      fontWeight: 400,
                    }}
                  >
                    {ch.nom}
                  </p>
                  <p
                    className="font-label uppercase"
                    style={{
                      color: "#9B8070",
                      fontSize: 10,
                      letterSpacing: "0.25em",
                      marginTop: 4,
                      fontWeight: 500,
                    }}
                  >
                    {ch.sanscrit}
                  </p>
                  <p
                    className="font-body font-light"
                    style={{
                      color: "#9B8070",
                      fontSize: 14,
                      lineHeight: 1.8,
                      marginTop: 10,
                      maxWidth: 560,
                    }}
                  >
                    {ch.description}
                  </p>
                </div>

                {/* Couleur(s) Lundaïa associée(s) */}
                <div className="flex items-center gap-2 justify-end">
                  {lundaiaCouleurs.length === 0 ? (
                    <span
                      className="font-label uppercase"
                      style={{
                        color: "#7A5C3E",
                        fontSize: 9,
                        letterSpacing: "0.2em",
                      }}
                    >
                      À venir
                    </span>
                  ) : (
                    lundaiaCouleurs.map((c) => (
                      <div
                        key={c.id}
                        className="flex flex-col items-center"
                        style={{ minWidth: 56 }}
                      >
                        <span
                          aria-hidden
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: "9999px",
                            background: c.hex,
                            border: "0.5px solid rgba(247,242,234,0.25)",
                          }}
                        />
                        <span
                          className="font-label uppercase"
                          style={{
                            color: "#9B8070",
                            fontSize: 9,
                            letterSpacing: "0.15em",
                            marginTop: 6,
                          }}
                        >
                          {c.nom}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* Indice sur le rattachement "data" */}
        <p
          className="font-body font-light text-center"
          style={{
            color: "#7A5C3E",
            fontSize: 12,
            marginTop: 48,
            maxWidth: 560,
            marginInline: "auto",
          }}
        >
          La collection Lundaïa couvre aujourd&apos;hui {CHAKRAS_LIST.length} des
          7 portes. Les autres arrivent, patiemment.
        </p>
      </div>
    </section>
  );
}

/* ================================================================
 *  SECTION 3 — Les charms (fond cream)
 * ================================================================ */

function SectionCharms() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      style={{ background: "#F7F2EA", padding: "120px 0" }}
    >
      <div className="container-luxury">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="section-label">
            Les symboles
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display italic text-charcoal"
            style={{
              fontSize: "clamp(36px, 5vw, 52px)",
              lineHeight: 1.1,
              marginTop: 12,
              fontWeight: 300,
            }}
          >
            Les 12 charms
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          style={{ marginTop: 64 }}
        >
          {CHARMS.map((charm) => (
            <motion.article
              key={charm.id}
              variants={fadeUp}
              className="flex flex-col items-center text-center"
              style={{
                background: "#FBF8F3",
                border: "0.5px solid #DDD0B8",
                borderRadius: 12,
                padding: 24,
              }}
            >
              <span
                className="font-display"
                style={{
                  color: "#2C2420",
                  fontSize: 32,
                  lineHeight: 1,
                  fontWeight: 400,
                }}
              >
                {charm.symbole}
              </span>
              <h3
                className="font-display italic text-charcoal"
                style={{
                  fontSize: 20,
                  lineHeight: 1.15,
                  marginTop: 12,
                  fontWeight: 400,
                }}
              >
                {charm.nom}
              </h3>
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
                {charm.signification}
              </p>
              <p
                className="font-body font-light"
                style={{
                  color: "#9B8070",
                  fontSize: 13,
                  lineHeight: 1.7,
                  marginTop: 12,
                }}
              >
                {charm.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
