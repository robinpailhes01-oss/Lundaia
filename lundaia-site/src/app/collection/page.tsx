"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/collection/ProductCard";
import { PRODUITS, TIER_LABEL, type Tier } from "@/lib/data";
import { fadeUp, staggerParent } from "@/lib/motion";

type Filter = "tous" | Tier;

const FILTRES: { id: Filter; label: string }[] = [
  { id: "tous", label: "Tous" },
  { id: "essentiel", label: TIER_LABEL.essentiel },
  { id: "signature", label: TIER_LABEL.signature },
  { id: "rituel", label: TIER_LABEL.rituel },
];

export default function CollectionPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("tous");

  const produits = useMemo(() => {
    if (activeFilter === "tous") return PRODUITS;
    return PRODUITS.filter((p) => p.tier === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <Navbar />

      <main style={{ paddingTop: 80, background: "#F7F2EA" }}>
        {/* ---------- Header ---------- */}
        <header
          className="text-center"
          style={{ background: "#F7F2EA", padding: "80px 0 60px" }}
        >
          <div className="container-luxury">
            <motion.div
              variants={staggerParent}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center"
            >
              <motion.p variants={fadeUp} className="section-label">
                La collection
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-display italic text-charcoal"
                style={{
                  fontSize: "clamp(44px, 6vw, 64px)",
                  lineHeight: 1.05,
                  fontWeight: 300,
                  marginTop: 16,
                }}
              >
                Tous nos bandanas
              </motion.h1>
              <motion.p
                variants={fadeUp}
                className="font-body font-light text-muted"
                style={{
                  fontSize: 18,
                  lineHeight: 1.7,
                  marginTop: 16,
                  maxWidth: 560,
                }}
              >
                Chaque couleur, une intention. Chaque pièce, une histoire.
              </motion.p>

              {/* ---------- Filtres ---------- */}
              <motion.div
                variants={fadeUp}
                className="flex flex-wrap items-center justify-center gap-3"
                style={{ marginTop: 40 }}
                role="tablist"
                aria-label="Filtrer par tier"
              >
                {FILTRES.map((f) => {
                  const active = activeFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(f.id)}
                      className="font-label uppercase"
                      style={{
                        padding: "8px 20px",
                        borderRadius: 2,
                        fontSize: 11,
                        fontWeight: 500,
                        letterSpacing: "0.2em",
                        background: active ? "#2C2420" : "transparent",
                        color: active ? "#F7F2EA" : "#9B8070",
                        border: active
                          ? "0.5px solid #2C2420"
                          : "0.5px solid #DDD0B8",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </header>

        {/* ---------- Grille ---------- */}
        <section
          className="container-luxury"
          style={{ paddingBottom: 120 }}
        >
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
            style={{ marginTop: 64 }}
          >
            <AnimatePresence mode="popLayout">
              {produits.map((produit) => (
                <ProductCard
                  key={produit.slug}
                  produit={produit}
                  layout
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {produits.length === 0 && (
            <p
              className="font-body font-light text-muted text-center"
              style={{ fontSize: 15, marginTop: 64 }}
            >
              Aucun bandana ne correspond à ce filtre pour l&apos;instant.
            </p>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
