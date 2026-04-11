"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

const STEPS = ["Format", "Couleur", "Charms", "Récap", "Commande"] as const;

interface StepsBarProps {
  etapeActuelle: number;
}

export default function StepsBar({ etapeActuelle }: StepsBarProps) {
  const safeEtape = Math.max(1, Math.min(STEPS.length, etapeActuelle));
  const progressPct = (safeEtape / STEPS.length) * 100;
  const current = STEPS[safeEtape - 1];

  return (
    <div className="w-full">
      {/* ---------- Mobile : étape X/5 + barre de progression ---------- */}
      <div className="md:hidden">
        <p
          className="font-label text-center uppercase"
          style={{
            color: "#9B8070",
            fontSize: 12,
            letterSpacing: "0.2em",
          }}
        >
          Étape {safeEtape} sur {STEPS.length} — {current}
        </p>
        <div
          className="relative"
          style={{
            marginTop: 16,
            height: 2,
            background: "#DDD0B8",
            borderRadius: 1,
            overflow: "hidden",
          }}
        >
          <motion.div
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: 2,
              background: "#C26348",
              borderRadius: 1,
            }}
          />
        </div>
      </div>

      {/* ---------- Desktop : 5 pastilles ---------- */}
      <div className="hidden md:flex">
        {STEPS.map((label, index) => {
          const stepNumber = index + 1;
          const isPast = stepNumber < safeEtape;
          const isActive = stepNumber === safeEtape;
          const isFirst = index === 0;
          const isLast = index === STEPS.length - 1;

          const base: React.CSSProperties = {
            flex: 1,
            padding: "12px 0",
            textAlign: "center",
            fontFamily: "var(--font-label)",
            fontSize: 11,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            borderTopLeftRadius: isFirst ? 2 : 0,
            borderBottomLeftRadius: isFirst ? 2 : 0,
            borderTopRightRadius: isLast ? 2 : 0,
            borderBottomRightRadius: isLast ? 2 : 0,
            transition: "background 0.3s ease, color 0.3s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
          };

          const stateStyle: React.CSSProperties = isActive
            ? { background: "#C26348", color: "#FFFFFF" }
            : isPast
              ? {
                  background: "rgba(194,99,72,0.08)",
                  color: "#C26348",
                  border: "0.5px solid rgba(194,99,72,0.25)",
                }
              : {
                  background: "rgba(221,208,184,0.09)",
                  color: "#9B8070",
                };

          return (
            <div key={label} style={{ ...base, ...stateStyle }}>
              {isPast && <Check size={12} strokeWidth={2} />}
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
