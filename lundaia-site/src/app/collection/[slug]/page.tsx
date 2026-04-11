"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BadgeFaitMain from "@/components/ui/BadgeFaitMain";
import {
  CHAKRAS_LIST,
  CHARMS,
  PRODUITS,
  TIER_LABEL,
  type Tier,
  getCouleur,
} from "@/lib/data";
import { fadeUp, staggerParent } from "@/lib/motion";
import { getCouleurPhoto, unsplashUrl } from "@/lib/photos";

const TIERS: {
  id: Tier;
  prix: number;
  description: string;
}[] = [
  { id: "essentiel", prix: 25, description: "Bandana uni, sans charm." },
  { id: "signature", prix: 39, description: "1 à 2 charms personnalisés." },
  { id: "rituel", prix: 55, description: "3 charms, le rituel complet." },
];

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const produit = PRODUITS.find((p) => p.slug === slug);
  const couleur = produit ? getCouleur(produit.couleurId) : undefined;

  // Important : tous les hooks doivent être appelés dans le même ordre
  // à chaque rendu (rules-of-hooks). On déclenche donc les hooks AVANT
  // le `notFound()` — leur state est simplement ignoré si on bascule
  // vers la 404.
  const [tierActif, setTierActif] = useState<Tier>(
    produit?.tier ?? "signature",
  );
  const charmsSugeres = useMemo(() => CHARMS.slice(0, 3), []);
  const [imgError, setImgError] = useState(false);

  if (!produit || !couleur) return notFound();

  const chakraShort =
    CHAKRAS_LIST.find((c) => c.nom === couleur.chakra)?.sousTitre ??
    couleur.chakra;

  const tierData = TIERS.find((t) => t.id === tierActif) ?? TIERS[0];
  const photo = getCouleurPhoto(couleur.id);

  return (
    <>
      <Navbar />

      <main
        style={{
          paddingTop: 120,
          background: "#F7F2EA",
          paddingBottom: 120,
        }}
      >
        <div className="container-luxury">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-16"
          >
            {/* ============= COLONNE GAUCHE — Visuel ============= */}
            <motion.div variants={fadeUp}>
              <div className="lg:sticky lg:top-24 flex flex-col items-center">
                {/* Photo lifestyle (avec fallback losange) */}
                <div
                  className="relative overflow-hidden w-full"
                  style={{
                    maxWidth: 500,
                    height: 500,
                    borderRadius: 8,
                    background: `${couleur.hex}12`,
                    boxShadow: `0 32px 80px ${couleur.hex}33`,
                  }}
                >
                  {photo && !imgError ? (
                    <Image
                      src={unsplashUrl(photo.id, 1200, 85)}
                      alt={photo.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 500px"
                      onError={() => setImgError(true)}
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        aria-hidden
                        style={{
                          width: 320,
                          height: 320,
                          transform: "rotate(45deg)",
                          background: couleur.hex,
                          borderRadius: 12,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Affirmation */}
                <p
                  className="font-display italic text-center"
                  style={{
                    color: "#C26348",
                    fontSize: 18,
                    lineHeight: 1.6,
                    marginTop: 32,
                    maxWidth: 500,
                    fontWeight: 300,
                  }}
                >
                  « {couleur.affirmation} »
                </p>

                {/* Badge "Fait main" */}
                <div style={{ marginTop: 32 }}>
                  <BadgeFaitMain size={84} />
                </div>
              </div>
            </motion.div>

            {/* ============= COLONNE DROITE — Infos ============= */}
            <motion.div variants={staggerParent} className="flex flex-col">
              {/* Tags */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center gap-2"
              >
                <span className={`badge-${produit.tier}`}>
                  {TIER_LABEL[produit.tier]}
                </span>
                <span
                  className="font-label uppercase"
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.2em",
                    border: "0.5px solid #DDD0B8",
                    color: "#9B8070",
                    borderRadius: 2,
                    padding: "4px 12px",
                    fontWeight: 500,
                  }}
                >
                  {chakraShort}
                </span>
              </motion.div>

              {/* Nom */}
              <motion.h1
                variants={fadeUp}
                className="font-display italic text-charcoal"
                style={{
                  fontSize: "clamp(40px, 5vw, 56px)",
                  lineHeight: 1.0,
                  fontWeight: 300,
                  marginTop: 16,
                }}
              >
                {produit.nom}
              </motion.h1>

              {/* Chakra */}
              <motion.p
                variants={fadeUp}
                className="font-label uppercase"
                style={{
                  color: "#9B8070",
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  marginTop: 8,
                  fontWeight: 500,
                }}
              >
                {couleur.chakra}
              </motion.p>

              <motion.hr
                variants={fadeUp}
                className="divider-luxury"
                style={{ margin: "32px 0" }}
              />

              {/* Sélecteur tier */}
              <motion.div variants={fadeUp}>
                <p
                  className="font-label uppercase"
                  style={{
                    color: "#9B8070",
                    fontSize: 10,
                    letterSpacing: "0.25em",
                    fontWeight: 500,
                  }}
                >
                  Choisis ton rituel
                </p>
                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                  style={{ marginTop: 12 }}
                >
                  {TIERS.map((t) => {
                    const active = t.id === tierActif;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTierActif(t.id)}
                        className="text-left"
                        style={{
                          padding: 16,
                          border: active
                            ? "1.5px solid #C26348"
                            : "0.5px solid #DDD0B8",
                          borderRadius: 8,
                          background: active
                            ? "rgba(194,99,72,0.03)"
                            : "#FBF8F3",
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                        }}
                      >
                        <p
                          className="font-label uppercase"
                          style={{
                            color: active ? "#C26348" : "#9B8070",
                            fontSize: 11,
                            letterSpacing: "0.2em",
                            fontWeight: 500,
                          }}
                        >
                          {TIER_LABEL[t.id]}
                        </p>
                        <p
                          className="font-display"
                          style={{
                            color: "#2C2420",
                            fontSize: 24,
                            lineHeight: 1.1,
                            marginTop: 6,
                            fontWeight: 400,
                          }}
                        >
                          {t.prix}€
                        </p>
                        <p
                          className="font-body font-light"
                          style={{
                            color: "#9B8070",
                            fontSize: 12,
                            lineHeight: 1.5,
                            marginTop: 6,
                          }}
                        >
                          {t.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Prix grand */}
              <motion.div
                variants={fadeUp}
                className="flex items-baseline gap-2"
                style={{ marginTop: 24 }}
              >
                <p
                  className="font-display"
                  style={{
                    color: "#2C2420",
                    fontSize: 64,
                    lineHeight: 1,
                    fontWeight: 400,
                  }}
                >
                  {tierData.prix}€
                </p>
                <p
                  className="font-body font-light"
                  style={{ color: "#9B8070", fontSize: 14 }}
                >
                  /pièce
                </p>
              </motion.div>

              {/* Bouton principal */}
              <motion.div variants={fadeUp} style={{ marginTop: 32 }}>
                <Link
                  href={`/configurateur?couleur=${couleur.id}`}
                  className="btn-primary"
                  style={{
                    width: "100%",
                    padding: "18px 24px",
                  }}
                >
                  Personnaliser ce bandana →
                </Link>
              </motion.div>

              {/* Bouton secondaire */}
              <motion.button
                variants={fadeUp}
                type="button"
                className="btn-outline"
                style={{
                  width: "100%",
                  padding: "16px 24px",
                  marginTop: 12,
                }}
              >
                Ajouter au panier
              </motion.button>

              {/* Intention */}
              <motion.div
                variants={fadeUp}
                style={{
                  marginTop: 40,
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
                  Ce que cette couleur te dit
                </p>
                <div
                  style={{
                    background: "rgba(194,99,72,0.03)",
                    borderLeft: "3px solid #C26348",
                    borderRadius: "0 8px 8px 0",
                    padding: 20,
                    marginTop: 16,
                  }}
                >
                  <p
                    className="font-display italic"
                    style={{
                      color: "#2C2420",
                      fontSize: 20,
                      lineHeight: 1.7,
                      fontWeight: 400,
                    }}
                  >
                    {couleur.intention}
                  </p>
                </div>
              </motion.div>

              {/* Charms suggérés */}
              <motion.div variants={fadeUp} style={{ marginTop: 40 }}>
                <p
                  className="font-label uppercase"
                  style={{
                    color: "#9B8070",
                    fontSize: 10,
                    letterSpacing: "0.25em",
                    fontWeight: 500,
                  }}
                >
                  Les charms qui vont bien
                </p>
                <div
                  className="flex flex-wrap gap-4"
                  style={{ marginTop: 16 }}
                >
                  {charmsSugeres.map((charm) => (
                    <div
                      key={charm.id}
                      className="charm-chip flex items-center gap-3"
                      style={{
                        padding: 12,
                        border: "0.5px solid #DDD0B8",
                        borderRadius: 8,
                        background: "#FBF8F3",
                        flex: "1 1 200px",
                        transition: "border-color 0.3s ease",
                      }}
                    >
                      <div
                        className="flex items-center justify-center"
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: "9999px",
                          background: "rgba(221,208,184,0.35)",
                        }}
                      >
                        <span
                          className="font-body"
                          style={{ fontSize: 20, color: "#2C2420" }}
                        >
                          {charm.symbole}
                        </span>
                      </div>
                      <div>
                        <p
                          className="font-display italic"
                          style={{
                            fontSize: 16,
                            color: "#2C2420",
                            lineHeight: 1.2,
                            fontWeight: 400,
                          }}
                        >
                          {charm.nom}
                        </p>
                        <p
                          className="font-body font-light"
                          style={{
                            fontSize: 12,
                            color: "#9B8070",
                            lineHeight: 1.4,
                            marginTop: 2,
                          }}
                        >
                          {charm.signification}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />

      <style>{`
        .charm-chip:hover {
          border-color: #B8892A;
        }
      `}</style>
    </>
  );
}
