"use client";

import Image from "next/image";
import { useState } from "react";
import { getBandanaImage } from "@/lib/images";
import { getCouleur } from "@/lib/data";

export type BandanaImageSize = "sm" | "md" | "lg" | "full";

interface BandanaImageProps {
  /** Identifiant couleur (correspond aux clés de `IMAGES.bandanas`). */
  couleurId: string;
  /** Hex de la couleur, utilisé pour le fallback si l'image ne charge pas. */
  couleurHex: string;
  /**
   * Taille preset. `full` prend 100 % de la boîte parente — utilise-le
   * quand tu veux gérer les dimensions depuis l'extérieur (carte
   * produit, hero du configurateur, fiche détail, etc.).
   */
  size?: BandanaImageSize;
  /** Afficher l'overlay statique des charms (petits cercles or en bas). */
  showCharms?: boolean;
  /** Symboles unicode à afficher dans l'overlay (si showCharms). */
  charmsSymboles?: string[];
  /** className pour positionner / arrondir / etc. */
  className?: string;
}

/** Dimensions en px pour chaque preset. `full` laisse le parent gérer. */
const SIZE_MAP: Record<Exclude<BandanaImageSize, "full">, number> = {
  sm: 120,
  md: 280,
  lg: 400,
};

/**
 * BandanaImage — composant réutilisable pour afficher la vraie photo
 * d'un bandana avec fallback gracieux et overlay charm optionnel.
 */
export default function BandanaImage({
  couleurId,
  couleurHex,
  size = "md",
  showCharms = false,
  charmsSymboles,
  className,
}: BandanaImageProps) {
  const [imgError, setImgError] = useState(false);

  const src = getBandanaImage(couleurId);
  const couleur = getCouleur(couleurId);
  const nom = couleur?.nom ?? couleurId;

  const dimensions: React.CSSProperties =
    size === "full"
      ? { width: "100%", height: "100%" }
      : { width: SIZE_MAP[size], height: SIZE_MAP[size] };

  return (
    <div
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 8,
        background: couleurHex,
        ...dimensions,
      }}
    >
      {!imgError ? (
        <Image
          src={src}
          alt={`Bandana ${nom}`}
          fill
          sizes={
            size === "sm"
              ? "120px"
              : size === "md"
                ? "280px"
                : size === "lg"
                  ? "400px"
                  : "(max-width: 640px) 100vw, 50vw"
          }
          onError={() => setImgError(true)}
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      ) : (
        /* Fallback — aplat couleur + label centré */
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: couleurHex,
            opacity: 0.85,
          }}
        >
          <span
            className="font-label uppercase"
            style={{
              color: "#FBF8F3",
              fontSize: 11,
              letterSpacing: "0.25em",
              fontWeight: 500,
              textShadow: "0 1px 6px rgba(26,18,8,0.35)",
            }}
          >
            {nom}
          </span>
        </div>
      )}

      {/* ---------- Overlay charms statique ---------- */}
      {showCharms &&
        charmsSymboles &&
        charmsSymboles.length > 0 && (
          <div
            className="absolute flex items-center justify-center"
            style={{
              left: 0,
              right: 0,
              bottom: 16,
              gap: 10,
              display: "flex",
              pointerEvents: "none",
            }}
          >
            {charmsSymboles.slice(0, 3).map((symbole, i) => (
              <div
                key={`${symbole}-${i}`}
                className="flex items-center justify-center font-body"
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "9999px",
                  background: "rgba(184,137,42,0.5)",
                  backdropFilter: "blur(4px)",
                  WebkitBackdropFilter: "blur(4px)",
                  border: "1.5px solid #FFFFFF",
                  color: "#FFFFFF",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {symbole}
              </div>
            ))}
          </div>
        )}
    </div>
  );
}
