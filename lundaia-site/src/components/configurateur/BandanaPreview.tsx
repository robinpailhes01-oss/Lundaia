"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
} from "framer-motion";
import {
  CHARMS,
  getCouleur,
  type Charm,
} from "@/lib/data";
import {
  DEFAULT_CHARM_POSITIONS,
  useConfigurateurStore,
  type CharmPosition,
} from "@/lib/store";

interface BandanaPreviewProps {
  couleurId: string | null;
  couleurHex?: string | null;
  charmsIds: string[];
  /** Taille en pixels (défaut 280). Le viewBox SVG interne reste 280×280. */
  size?: number;
  /** Affiche l'affirmation de la couleur sous le bandana (défaut true). */
  showAffirmation?: boolean;
  /** Active le drag & drop des charms (défaut false). */
  draggable?: boolean;
}

const CHARM_SIZE = 32;

/** Taille visible du bandana losange à l'intérieur du viewBox 280×280. */
const SIDE = 198;
const OFFSET = (280 - SIDE) / 2;

export default function BandanaPreview({
  couleurId,
  couleurHex,
  charmsIds,
  size = 280,
  showAffirmation = true,
  draggable = false,
}: BandanaPreviewProps) {
  const couleur = couleurId ? getCouleur(couleurId) : undefined;
  const effectiveHex = couleurHex ?? couleur?.hex ?? null;

  const containerRef = useRef<HTMLDivElement>(null);
  const charmPositions = useConfigurateurStore((s) => s.charmPositions);
  const setCharmPosition = useConfigurateurStore((s) => s.setCharmPosition);

  // Tooltip "Glisse pour repositionner" — visible 3 s au premier montage
  // en mode draggable. L'état initial est `draggable` lui-même, on se
  // contente ensuite de masquer le hint après le timeout.
  const [hintVisible, setHintVisible] = useState(draggable);
  useEffect(() => {
    if (!draggable) return;
    const timer = window.setTimeout(() => setHintVisible(false), 3000);
    return () => window.clearTimeout(timer);
  }, [draggable]);

  return (
    <div className="flex flex-col items-center">
      {/* ---------- Container bandana + charms ---------- */}
      <div
        ref={containerRef}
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

          {/* Bandana : carré rotaté 45° avec coins arrondis */}
          <rect
            x={OFFSET}
            y={OFFSET}
            width={SIDE}
            height={SIDE}
            rx={12}
            ry={12}
            transform="rotate(45 140 140)"
            fill={effectiveHex ?? "#DDD0B8"}
            style={{ transition: "fill 0.4s ease" }}
          />

          {!effectiveHex && (
            <rect
              x={OFFSET}
              y={OFFSET}
              width={SIDE}
              height={SIDE}
              rx={12}
              ry={12}
              transform="rotate(45 140 140)"
              fill="url(#bandana-dots)"
            />
          )}
        </svg>

        {/* ---------- Charms — surcouche DOM absolue ---------- */}
        <AnimatePresence>
          {charmsIds.slice(0, 3).map((id, index) => {
            const charm = CHARMS.find((c) => c.id === id);
            if (!charm) return null;
            const fallback =
              DEFAULT_CHARM_POSITIONS[index] ??
              DEFAULT_CHARM_POSITIONS[DEFAULT_CHARM_POSITIONS.length - 1];
            const pos = charmPositions[id] ?? fallback;
            return (
              <DraggableCharm
                key={id}
                id={id}
                charm={charm}
                pos={pos}
                containerRef={containerRef}
                draggable={draggable}
                onChange={setCharmPosition}
                showLabel={!draggable}
              />
            );
          })}
        </AnimatePresence>

        {/* ---------- Hint "Glisse pour repositionner" ---------- */}
        <AnimatePresence>
          {draggable && hintVisible && charmsIds.length > 0 && (
            <motion.div
              key="drag-hint"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="absolute pointer-events-none"
              style={{
                top: -32,
                left: "50%",
                transform: "translateX(-50%)",
                whiteSpace: "nowrap",
                fontFamily: "var(--font-label)",
                fontSize: 9,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#9B8070",
                fontWeight: 500,
              }}
            >
              Glisse pour repositionner
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ---------- Affirmation ---------- */}
      {showAffirmation && (
        <div
          className="flex items-center justify-center"
          style={{ marginTop: 24, minHeight: 64, maxWidth: 280 }}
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

/* ================================================================
 *  Charm draggable
 *  ─────────────────────────────────────────────────────────────
 *  Utilise framer-motion `drag` + `useMotionValue` pour la
 *  position visuelle. Le store (en %) reste la source de vérité :
 *  à chaque montage ou à chaque changement de position externe,
 *  on re-synchronise les motion values depuis le store.
 * ================================================================ */

function DraggableCharm({
  id,
  charm,
  pos,
  containerRef,
  draggable,
  onChange,
  showLabel,
}: {
  id: string;
  charm: Charm;
  pos: CharmPosition;
  containerRef: RefObject<HTMLDivElement | null>;
  draggable: boolean;
  onChange: (charmId: string, pos: CharmPosition) => void;
  showLabel: boolean;
}) {
  // Position en pixels, top-left du charm (soustraction CHARM_SIZE / 2
  // pour que `pos` représente bien le CENTRE).
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Synchronisation store → motion values.
  // useLayoutEffect pour écrire les valeurs AVANT le paint → aucun flash
  // au montage. Pas de setState ici : on pilote directement les
  // motion values, qui sont des "refs" côté framer-motion.
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    x.set((pos.x / 100) * rect.width - CHARM_SIZE / 2);
    y.set((pos.y / 100) * rect.height - CHARM_SIZE / 2);
  }, [pos.x, pos.y, containerRef, x, y]);

  // Re-sync lors d'un resize fenêtre.
  useEffect(() => {
    function onResize() {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;
      x.set((pos.x / 100) * rect.width - CHARM_SIZE / 2);
      y.set((pos.y / 100) * rect.height - CHARM_SIZE / 2);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pos.x, pos.y, containerRef, x, y]);

  function handleDragEnd() {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const centerX = x.get() + CHARM_SIZE / 2;
    const centerY = y.get() + CHARM_SIZE / 2;
    const newXPct = (centerX / rect.width) * 100;
    const newYPct = (centerY / rect.height) * 100;
    onChange(id, {
      x: Math.max(5, Math.min(95, newXPct)),
      y: Math.max(5, Math.min(95, newYPct)),
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      drag={draggable}
      dragConstraints={containerRef}
      dragElastic={0}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.2, zIndex: 50 }}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: CHARM_SIZE,
        height: CHARM_SIZE,
        x,
        y,
        cursor: draggable ? "grab" : "default",
        zIndex: 10,
        touchAction: draggable ? "none" : "auto",
      }}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: CHARM_SIZE,
          height: CHARM_SIZE,
          borderRadius: "9999px",
          background: "#B8892A",
          border: "2px solid #FFFFFF",
          color: "#FFFFFF",
          fontSize: 16,
          fontFamily: "var(--font-body)",
          boxShadow: "0 10px 24px -10px rgba(184,137,42,0.55)",
          userSelect: "none",
        }}
      >
        {charm.symbole}
      </div>

      {showLabel && (
        <span
          className="absolute font-body pointer-events-none"
          style={{
            top: CHARM_SIZE + 4,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 10,
            fontWeight: 300,
            color: "#9B8070",
            whiteSpace: "nowrap",
          }}
        >
          {charm.nom}
        </span>
      )}
    </motion.div>
  );
}
