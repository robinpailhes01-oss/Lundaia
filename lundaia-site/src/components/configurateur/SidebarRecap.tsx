"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CHARMS, TIER_LABEL, getCouleur, getFormat } from "@/lib/data";
import { useConfigurateurStore } from "@/lib/store";
import BandanaPreview from "./BandanaPreview";

interface SidebarRecapProps {
  onNext: () => void;
  onPrev: () => void;
  canNext: boolean;
  nextLabel?: string;
}

export default function SidebarRecap({
  onNext,
  onPrev,
  canNext,
  nextLabel = "Continuer →",
}: SidebarRecapProps) {
  const etape = useConfigurateurStore((s) => s.etape);
  const format = useConfigurateurStore((s) => s.format);
  const couleurId = useConfigurateurStore((s) => s.couleurId);
  const charmsIds = useConfigurateurStore((s) => s.charmsIds);
  const getTier = useConfigurateurStore((s) => s.getTier);
  const getPrix = useConfigurateurStore((s) => s.getPrix);

  const couleur = couleurId ? getCouleur(couleurId) : undefined;
  const formatData = getFormat(format);
  const tier = getTier();
  const prix = getPrix();

  const charmsNoms = charmsIds
    .map((id) => CHARMS.find((c) => c.id === id)?.nom)
    .filter(Boolean)
    .join(" · ");

  return (
    <aside
      className="sticky top-24 w-full"
      style={{
        background: "#FBF8F3",
        border: "0.5px solid #DDD0B8",
        borderRadius: 16,
        padding: 24,
      }}
    >
      {/* ---------- Mini preview ---------- */}
      <div className="flex justify-center">
        <BandanaPreview
          couleurId={couleurId}
          charmsIds={charmsIds}
          size={120}
          showAffirmation={false}
        />
      </div>

      <hr className="divider-luxury" style={{ margin: "20px auto" }} />

      {/* ---------- Récap compact ---------- */}
      <ul className="flex flex-col gap-4">
        <RecapRow label="Format">
          <span className="recap-value">
            {formatData?.court ?? "—"}
          </span>
        </RecapRow>

        <RecapRow label="Couleur">
          {couleur ? (
            <span className="flex items-center gap-2">
              <span
                aria-hidden
                style={{
                  width: 14,
                  height: 14,
                  background: couleur.hex,
                  borderRadius: 2,
                  border: "0.5px solid rgba(26,18,8,0.15)",
                }}
              />
              <span className="recap-value">{couleur.nom}</span>
            </span>
          ) : (
            <span className="recap-value recap-empty">—</span>
          )}
        </RecapRow>

        <RecapRow label="Charms">
          <span className="recap-value">
            {charmsNoms || <span className="recap-empty">—</span>}
          </span>
        </RecapRow>
      </ul>

      <hr className="divider-luxury" style={{ margin: "20px auto" }} />

      {/* ---------- Tier + Prix ---------- */}
      <div className="flex items-end justify-between gap-4">
        <span className={`badge-${tier}`}>{TIER_LABEL[tier]}</span>
        <AnimatePresence mode="wait">
          <motion.p
            key={prix}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="font-display"
            style={{
              fontSize: 48,
              lineHeight: 1,
              color: "#2C2420",
              fontWeight: 400,
            }}
          >
            {prix}€
          </motion.p>
        </AnimatePresence>
      </div>

      {/* ---------- Boutons ---------- */}
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        className="btn-primary"
        style={{
          width: "100%",
          padding: "14px 20px",
          marginTop: 24,
          opacity: canNext ? 1 : 0.4,
          cursor: canNext ? "pointer" : "not-allowed",
        }}
      >
        {nextLabel}
      </button>

      {etape > 1 && (
        <div className="flex justify-center" style={{ marginTop: 12 }}>
          <button
            type="button"
            onClick={onPrev}
            className="link-ghost"
            style={{ border: 0, background: "transparent" }}
          >
            ← Étape précédente
          </button>
        </div>
      )}

      <style>{`
        .recap-value {
          font-family: var(--font-body);
          font-weight: 300;
          font-size: 13px;
          color: #2C2420;
        }
        .recap-empty {
          color: #9B8070;
        }
      `}</style>
    </aside>
  );
}

function RecapRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-center justify-between gap-4">
      <span
        className="font-label uppercase"
        style={{
          color: "#9B8070",
          fontSize: 10,
          letterSpacing: "0.2em",
          fontWeight: 500,
        }}
      >
        {label}
      </span>
      <div className="text-right">{children}</div>
    </li>
  );
}
