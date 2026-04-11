"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { getCouleur, type Produit } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import BandanaImage from "@/components/ui/BandanaImage";

interface ProductCardProps {
  produit: Produit;
  /** Permet au parent (AnimatePresence) d'orchestrer le layout animé. */
  layout?: boolean;
}

export default function ProductCard({ produit, layout }: ProductCardProps) {
  const couleur = getCouleur(produit.couleurId);
  if (!couleur) return null;

  return (
    <motion.article
      layout={layout}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: 16 }}
      whileHover={{
        borderColor: "#C26348",
        transition: { duration: 0.4 },
      }}
      className="product-card overflow-hidden radius-card flex flex-col"
      style={{
        background: "#FBF8F3",
        border: "0.5px solid #DDD0B8",
      }}
    >
      {/* Zone cliquable vers la fiche produit */}
      <Link href={`/collection/${produit.slug}`} className="flex flex-col">
        {/* ---- Zone visuelle : vraie photo bandana ---- */}
        <div
          className="product-card-image relative overflow-hidden"
          style={{ height: 220 }}
        >
          <BandanaImage
            couleurId={produit.couleurId}
            couleurHex={couleur.hex}
            size="full"
          />
        </div>

        {/* ---- Corps ---- */}
        <div className="p-6">
          <span className={`badge-${produit.tier}`}>{produit.tier}</span>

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
        </div>
      </Link>

      {/* ---- CTA externe : ne peut pas être imbriqué dans le Link précédent ---- */}
      <div className="px-6 pb-6">
        <Link
          href={`/configurateur?couleur=${produit.couleurId}`}
          className="card-cta font-label text-[11px] uppercase"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            padding: "12px 0",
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

      <style>{`
        .card-cta:hover {
          background: #C26348;
          color: #FFFFFF;
          transform: translateY(-1px);
        }
        .product-card-image > div {
          transition: transform 0.6s cubic-bezier(0.25, 0, 0, 1);
        }
        .product-card:hover .product-card-image > div {
          transform: scale(1.05);
        }
      `}</style>
    </motion.article>
  );
}
