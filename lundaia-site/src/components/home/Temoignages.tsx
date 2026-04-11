"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import BandanaImage from "@/components/ui/BandanaImage";
import { getCouleur } from "@/lib/data";
import { IMAGES } from "@/lib/images";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";

type Tier = "essentiel" | "signature" | "rituel";

interface Temoignage {
  couleurId: string;
  avatarKey: keyof typeof IMAGES.avatars;
  initiale: string;
  prenom: string;
  signe: string;
  citation: string;
  tagLabel: string;
  tagTier: Tier;
  avatarBg: string;
  avatarColor: string;
}

const TEMOIGNAGES: Temoignage[] = [
  {
    couleurId: "sauge",
    avatarKey: "lea",
    initiale: "L",
    prenom: "Léa",
    signe: "Balance",
    citation:
      "Ce bandana sauge est devenu mon talisman du matin. Je le noue et je sais que ma journée commence bien.",
    tagLabel: "Sauge · Cœur",
    tagTier: "signature",
    avatarBg: "rgba(194, 99, 72, 0.12)",
    avatarColor: "#C26348",
  },
  {
    couleurId: "terracotta",
    avatarKey: "marie",
    initiale: "M",
    prenom: "Marie",
    signe: "Lion",
    citation:
      "Le terracotta avec le charm soleil, c'est exactement ce dont j'avais besoin pour me rappeler ma force chaque matin.",
    tagLabel: "Terracotta · Racine",
    tagTier: "signature",
    avatarBg: "rgba(184, 137, 42, 0.12)",
    avatarColor: "#B8892A",
  },
  {
    couleurId: "lavande",
    avatarKey: "ines",
    initiale: "I",
    prenom: "Inès",
    signe: "Poissons",
    citation:
      "Je ne croyais pas trop à tout ça au départ. Maintenant je ne pars jamais sans lui.",
    tagLabel: "Lavande · Troisième œil",
    tagTier: "rituel",
    avatarBg: "rgba(155, 139, 176, 0.12)",
    avatarColor: "#9B8BB0",
  },
];

export default function Temoignages() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  return (
    <section
      ref={ref}
      className="w-full"
      style={{ background: "#F7F2EA", padding: "100px 0" }}
    >
      <div className="container-luxury">
        {/* ---------- Header ---------- */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display italic text-charcoal"
            style={{
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: 1.15,
            }}
          >
            Ce qu&apos;elles en disent
          </motion.h2>
        </motion.div>

        {/* ---------- 3 cartes ---------- */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ marginTop: 64 }}
        >
          {TEMOIGNAGES.map((t) => {
            const couleur = getCouleur(t.couleurId);
            return (
              <motion.article
                key={t.prenom}
                variants={fadeUp}
                className="flex flex-col overflow-hidden radius-panel"
                style={{
                  background: "#FBF8F3",
                  border: "0.5px solid #DDD0B8",
                }}
              >
                {/* ---- Photo bandana en tête ---- */}
                <div
                  className="relative w-full"
                  style={{
                    height: 140,
                    background: couleur?.hex ?? "#DDD0B8",
                  }}
                >
                  <BandanaImage
                    couleurId={t.couleurId}
                    couleurHex={couleur?.hex ?? "#DDD0B8"}
                    size="full"
                  />
                </div>

                {/* ---- Contenu texte ---- */}
                <div style={{ padding: 28 }}>
                  <AvatarWithFallback temoignage={t} />

                  {/* Prénom + signe */}
                  <p
                    className="font-label uppercase text-muted"
                    style={{
                      fontSize: 10,
                      letterSpacing: "0.2em",
                      marginTop: 12,
                    }}
                  >
                    {t.prenom} · {t.signe}
                  </p>

                  {/* Citation */}
                  <p
                    className="font-display italic text-charcoal"
                    style={{
                      fontSize: 18,
                      lineHeight: 1.7,
                      marginTop: 12,
                      fontWeight: 300,
                    }}
                  >
                    « {t.citation} »
                  </p>

                  {/* Tag */}
                  <div style={{ marginTop: 16 }}>
                    <span className={`badge-${t.tagTier}`}>{t.tagLabel}</span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function AvatarWithFallback({ temoignage }: { temoignage: Temoignage }) {
  const [imgError, setImgError] = useState(false);
  const avatarSrc = IMAGES.avatars[temoignage.avatarKey];

  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: 56,
        height: 56,
        borderRadius: "9999px",
        background: temoignage.avatarBg,
        border: "2px solid #DDD0B8",
      }}
    >
      {!imgError ? (
        <Image
          src={avatarSrc}
          alt={`Portrait de ${temoignage.prenom}`}
          fill
          sizes="56px"
          onError={() => setImgError(true)}
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-display italic"
            style={{
              fontSize: 20,
              color: temoignage.avatarColor,
              lineHeight: 1,
            }}
          >
            {temoignage.initiale}
          </span>
        </div>
      )}
    </div>
  );
}
