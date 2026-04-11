"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PRODUITS, getCouleur } from "@/lib/data";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

/**
 * Convertit un hex #RRGGBB en `rgba()` avec alpha explicite
 * — évite les dépendances à l'opacité CSS pour rester prévisible.
 */
function hexToRgba(hex: string, alpha: number): string {
  const normalized = hex.replace("#", "");
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function CollectionGrid() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  const featured = PRODUITS.filter((p) => p.featured);

  return (
    <section
      ref={ref}
      className="w-full"
      style={{ background: "#F7F2EA", padding: "120px 0" }}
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
            La collection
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
            La collection
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-body font-light text-muted"
            style={{ fontSize: 16, marginTop: 12 }}
          >
            Chaque pièce, une intention
          </motion.p>
        </motion.div>

        {/* ---------- Grille ---------- */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          style={{ marginTop: 64 }}
        >
          {featured.map((produit) => {
            const couleur = getCouleur(produit.couleurId);
            if (!couleur) return null;

            return (
              <motion.article
                key={produit.slug}
                variants={fadeUp}
                whileHover={{
                  scale: 1.02,
                  borderColor: "#C26348",
                  transition: { duration: 0.4 },
                }}
                className="overflow-hidden radius-card"
                style={{
                  background: "#FBF8F3",
                  border: "0.5px solid #DDD0B8",
                }}
              >
                {/* ---- Zone visuelle ---- */}
                <div
                  className="flex items-center justify-center"
                  style={{
                    height: 220,
                    background: hexToRgba(couleur.hex, 0.12),
                  }}
                >
                  <div
                    aria-hidden
                    className="rotate-45"
                    style={{
                      height: 80,
                      width: 80,
                      background: couleur.hex,
                    }}
                  />
                </div>

                {/* ---- Corps ---- */}
                <div className="p-6">
                  <span className={`badge-${produit.tier}`}>
                    {produit.tier}
                  </span>

                  <h3
                    className="font-display italic text-charcoal"
                    style={{ fontSize: 22, lineHeight: 1.2, marginTop: 8 }}
                  >
                    {produit.nom}
                  </h3>

                  <p
                    className="font-label uppercase text-muted"
                    style={{
                      fontSize: 10,
                      letterSpacing: "0.2em",
                      marginTop: 4,
                    }}
                  >
                    {couleur.chakra}
                  </p>

                  <p
                    className="font-body text-charcoal"
                    style={{
                      fontSize: 20,
                      fontWeight: 500,
                      marginTop: 16,
                    }}
                  >
                    {produit.prix} €
                  </p>

                  <Link
                    href={`/configurateur?couleur=${produit.couleurId}`}
                    className="card-cta font-label text-[11px] uppercase"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                      padding: "12px 0",
                      marginTop: 16,
                      border: "0.5px solid #C26348",
                      borderRadius: 2,
                      color: "#C26348",
                      letterSpacing: "0.2em",
                      fontWeight: 500,
                      transition:
                        "background 0.3s ease, color 0.3s ease, transform 0.3s ease",
                    }}
                  >
                    Personnaliser
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* ---------- Lien bas ---------- */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex justify-center"
          style={{ marginTop: 48 }}
        >
          <Link href="/collection" className="link-ghost">
            Voir toute la collection →
          </Link>
        </motion.div>
      </div>

      {/*
        Hover sur le bouton de carte — un sélecteur global est ici
        plus fiable que whileHover (qui casserait le Link).
      */}
      <style>{`
        .card-cta:hover {
          background: #C26348;
          color: #FFFFFF;
          transform: translateY(-1px);
        }
      `}</style>
    </section>
  );
}
