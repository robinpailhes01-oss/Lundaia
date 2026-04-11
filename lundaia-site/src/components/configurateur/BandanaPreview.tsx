"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CHARMS, getCouleur } from "@/lib/data";

interface BandanaPreviewProps {
  couleurId: string | null;
  couleurHex?: string | null;
  charmsIds: string[];
  /** Taille en pixels (défaut 280). Le viewBox interne reste 280×280. */
  size?: number;
  /** Affiche l'affirmation de la couleur sous le bandana (défaut true). */
  showAffirmation?: boolean;
}

/**
 * Positions des charms dans le viewBox 280×280 (pré-rotation).
 * Le `<rect>` du bandana est tourné de 45° autour de (140,140) → losange visible.
 * Les charms restent dans le système de coord. non-tourné et apparaissent
 * au-dessus, à gauche et à droite du losange.
 */
const POSITIONS = [
  { x: 140, y: 20 }, // top-center
  { x: 20, y: 140 }, // left-center
  { x: 260, y: 140 }, // right-center
] as const;

export default function BandanaPreview({
  couleurId,
  couleurHex,
  charmsIds,
  size = 280,
  showAffirmation = true,
}: BandanaPreviewProps) {
  const couleur = couleurId ? getCouleur(couleurId) : undefined;
  const effectiveHex = couleurHex ?? couleur?.hex ?? null;

  // Taille côté du carré inscrit dans un 280×280 rotation 45° → 280/√2 ≈ 198
  const side = 198;
  const offset = (280 - side) / 2; // 41

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 280 280"
          role="img"
          aria-label="Aperçu du bandana"
          style={{
            filter:
              "drop-shadow(0 30px 40px rgba(44,36,32,0.12)) drop-shadow(0 6px 14px rgba(44,36,32,0.06))",
          }}
        >
          <defs>
            <pattern
              id="bandana-dots"
              x="0"
              y="0"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="7" cy="7" r="1.2" fill="#9B8070" fillOpacity="0.35" />
            </pattern>
          </defs>

          {/* --- Bandana : carré rotaté 45° avec coins arrondis --- */}
          <rect
            x={offset}
            y={offset}
            width={side}
            height={side}
            rx={12}
            ry={12}
            transform="rotate(45 140 140)"
            fill={effectiveHex ?? "#DDD0B8"}
            style={{ transition: "fill 0.4s ease" }}
          />

          {/* Empty state — motif pointillé subtil par-dessus */}
          {!effectiveHex && (
            <rect
              x={offset}
              y={offset}
              width={side}
              height={side}
              rx={12}
              ry={12}
              transform="rotate(45 140 140)"
              fill="url(#bandana-dots)"
            />
          )}

          {/* --- Charms — apparaissent un par un avec spring --- */}
          <AnimatePresence>
            {charmsIds.slice(0, 3).map((id, i) => {
              const charm = CHARMS.find((c) => c.id === id);
              if (!charm) return null;
              const pos = POSITIONS[i];
              return (
                <motion.g
                  key={id}
                  initial={{ scale: 0, opacity: 0, y: -20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                >
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={14}
                    fill="#B8892A"
                    stroke="#F7F2EA"
                    strokeWidth={1.5}
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight={500}
                    fill="#FFFFFF"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {charm.symbole}
                  </text>
                </motion.g>
              );
            })}
          </AnimatePresence>
        </svg>
      </div>

      {/* ---------- Affirmation ---------- */}
      {showAffirmation && (
        <div
          className="flex items-center justify-center"
          style={{
            marginTop: 24,
            minHeight: 64,
            maxWidth: 280,
          }}
        >
          <AnimatePresence mode="wait">
            {couleur && (
              <motion.p
                key={couleur.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="font-display italic text-center"
                style={{
                  color: "#C26348",
                  fontSize: 15,
                  lineHeight: 1.6,
                  fontWeight: 300,
                }}
              >
                « {couleur.affirmation} »
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
