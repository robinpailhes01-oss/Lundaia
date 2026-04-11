"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerParent } from "@/lib/motion";
import { HERO_PHOTO, unsplashUrl } from "@/lib/photos";

const MARQUEE_WORDS =
  "TERRACOTTA · CHAKRA RACINE · FAIT MAIN · INTENTION · SAUGE · CHAKRA CŒUR · OR · CHAKRA PLEXUS · ";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-cream">
      {/* ---------- Photo lifestyle (droite) ---------- */}
      <div
        aria-hidden={imgError}
        className="pointer-events-none absolute inset-y-0 right-0 z-0"
        style={{
          width: "min(45vw, 720px)",
        }}
      >
        {!imgError ? (
          <Image
            src={unsplashUrl(HERO_PHOTO.id, 1600, 80)}
            alt={HERO_PHOTO.alt}
            fill
            priority
            sizes="45vw"
            onError={() => setImgError(true)}
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        ) : (
          // Fallback : losange terra discret si l'image ne charge pas
          <div
            className="absolute h-[500px] w-[500px] rotate-45 bottom-[-100px] right-[-100px]"
            style={{ background: "#C26348", opacity: 0.08 }}
          />
        )}

        {/* Voile cream → transparent de droite à gauche */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to left, transparent 0%, rgba(247,242,234,0.25) 30%, rgba(247,242,234,0.85) 65%, #F7F2EA 100%)",
          }}
        />
      </div>

      {/* ---------- Contenu — aligné à gauche ---------- */}
      <div className="container-luxury relative z-10 h-full flex items-center">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left max-w-2xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-label text-[11px] font-medium uppercase text-muted"
            style={{ letterSpacing: "0.25em", marginBottom: 32 }}
          >
            Collection Solstice — SS26
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display italic font-light text-charcoal"
            style={{
              fontSize: "clamp(48px, 9vw, 80px)",
              lineHeight: 1.0,
              letterSpacing: "-0.01em",
            }}
          >
            Porte ton intention.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-body font-light text-muted"
            style={{
              fontSize: "clamp(16px, 1.6vw, 20px)",
              lineHeight: 1.7,
              marginTop: 24,
              maxWidth: 520,
            }}
          >
            Des bandanas faits main, chargés de sens.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center gap-8"
            style={{ marginTop: 48 }}
          >
            <Link href="/configurateur" className="btn-primary">
              Créer mon bandana
            </Link>
            <Link href="/collection" className="link-ghost">
              Découvrir la collection →
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* ---------- Marquee défilant ---------- */}
      <div
        className="absolute left-0 right-0 z-10 overflow-hidden pointer-events-none"
        style={{ bottom: 40 }}
        aria-hidden
      >
        <div
          className="lundaia-marquee flex whitespace-nowrap"
          style={{
            fontFamily: "var(--font-label)",
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#DDD0B8",
          }}
        >
          <span>{MARQUEE_WORDS.repeat(3)}</span>
          <span>{MARQUEE_WORDS.repeat(3)}</span>
          <span>{MARQUEE_WORDS.repeat(3)}</span>
        </div>
      </div>

      <style>{`
        @keyframes lundaia-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        .lundaia-marquee {
          animation: lundaia-marquee 20s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
}
