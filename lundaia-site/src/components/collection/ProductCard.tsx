"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { getCouleur, type Produit } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { getCouleurPhoto, unsplashUrl } from "@/lib/photos";

interface ProductCardProps {
  produit: Produit;
  /** Permet au parent (AnimatePresence) d'orchestrer le layout animé. */
  layout?: boolean;
}

/** Convertit un hex #RRGGBB en rgba() avec alpha explicite. */
function hexToRgba(hex: string, alpha: number): string {
  const normalized = hex.replace("#", "");
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function ProductCard({ produit, layout }: ProductCardProps) {
  const couleur = getCouleur(produit.couleurId);
  const photo = getCouleurPhoto(produit.couleurId);
  const [imgError, setImgError] = useState(false);

  if (!couleur) return null;

  const fallbackBg = hexToRgba(couleur.hex, 0.12);

  return (
    <motion.article
      layout={layout}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: 16 }}
      whileHover={{
        scale: 1.02,
        borderColor: "#C26348",
        transition: { duration: 0.4 },
      }}
      className="overflow-hidden radius-card flex flex-col"
      style={{
        background: "#FBF8F3",
        border: "0.5px solid #DDD0B8",
      }}
    >
      {/* Zone cliquable vers la fiche produit */}
      <Link href={`/collection/${produit.slug}`} className="flex flex-col">
        {/* ---- Zone visuelle : photo Unsplash ou losange fallback ---- */}
        <div
          className="relative overflow-hidden"
          style={{
            height: 220,
            background: fallbackBg,
          }}
        >
          {photo && !imgError ? (
            <Image
              src={unsplashUrl(photo.id, 800, 80)}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={() => setImgError(true)}
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                aria-hidden
                className="rotate-45"
                style={{
                  height: 80,
                  width: 80,
                  background: couleur.hex,
                  boxShadow: "0 12px 30px -18px rgba(0,0,0,0.3)",
                }}
              />
            </div>
          )}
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
      `}</style>
    </motion.article>
  );
}
