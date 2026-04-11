"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import BadgeFaitMain from "@/components/ui/BadgeFaitMain";
import { fadeUp, staggerParent } from "@/lib/motion";

const MARQUEE_WORDS =
  "TERRACOTTA · CHAKRA RACINE · FAIT MAIN · INTENTION · SAUGE · CHAKRA CŒUR · OR · ";

/* Positions fixes des 3 charms dorés sur le bandana décoratif (coords 0-320). */
const DECO_CHARMS = [
  { x: 160, y: 30, symbole: "✦" }, // haut
  { x: 30, y: 160, symbole: "☽" }, // gauche
  { x: 290, y: 160, symbole: "❋" }, // droite
] as const;

export default function Hero() {
  return (
    <section
      className="relative h-screen min-h-[640px] w-full overflow-hidden"
      style={{ background: "#1A1208" }}
    >
      {/* =============================================================
           FOND — 3 cercles flous qui flottent doucement
           ============================================================= */}
      <div
        aria-hidden
        className="hero-blob hero-blob-1 pointer-events-none absolute z-0"
        style={{
          top: -100,
          right: -100,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "#C26348",
          opacity: 0.06,
          filter: "blur(60px)",
        }}
      />
      <div
        aria-hidden
        className="hero-blob hero-blob-2 pointer-events-none absolute z-0"
        style={{
          bottom: 100,
          left: 200,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "#B8892A",
          opacity: 0.05,
          filter: "blur(70px)",
        }}
      />
      <div
        aria-hidden
        className="hero-blob hero-blob-3 pointer-events-none absolute z-0"
        style={{
          top: 200,
          left: -50,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "#7D8F6E",
          opacity: 0.04,
          filter: "blur(60px)",
        }}
      />

      {/* =============================================================
           BANDANA DÉCORATIF ROTATIF — caché en mobile
           ============================================================= */}
      <div
        aria-hidden
        className="hidden md:block absolute z-0"
        style={{
          right: "8vw",
          top: "50%",
          transform: "translateY(-50%)",
          width: 320,
          height: 320,
        }}
      >
        <div className="hero-bandana relative" style={{ width: 320, height: 320 }}>
          <svg
            viewBox="0 0 320 320"
            width="320"
            height="320"
            style={{ filter: "drop-shadow(0 30px 60px rgba(194,99,72,0.35))" }}
          >
            <rect
              x="35"
              y="35"
              width="250"
              height="250"
              rx="14"
              ry="14"
              fill="#C26348"
              fillOpacity="0.9"
              transform="rotate(45 160 160)"
            />
            {DECO_CHARMS.map((c) => (
              <g key={c.symbole}>
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={14}
                  fill="#B8892A"
                  stroke="#F7F2EA"
                  strokeWidth={1.2}
                />
                <text
                  x={c.x}
                  y={c.y + 5}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight={500}
                  fill="#FFFFFF"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {c.symbole}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* =============================================================
           CONTENU — aligné à gauche, padding-left 10vw
           ============================================================= */}
      <div
        className="relative z-10 h-full flex items-center"
        style={{ paddingLeft: "10vw", paddingRight: "5vw" }}
      >
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left max-w-2xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-label uppercase"
            style={{
              color: "#9B8070",
              fontSize: 11,
              letterSpacing: "0.25em",
              fontWeight: 500,
              marginBottom: 32,
            }}
          >
            Collection Solstice — SS26
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display font-light"
            style={{
              fontSize: "clamp(52px, 9vw, 88px)",
              lineHeight: 1.0,
              letterSpacing: "-0.01em",
            }}
          >
            <span style={{ display: "block", color: "#F7F2EA" }}>
              Porte ton
            </span>
            <span
              style={{
                display: "block",
                color: "#C26348",
                fontStyle: "italic",
              }}
            >
              intention.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-body font-light"
            style={{
              color: "#9B8070",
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
            className="flex flex-wrap items-center gap-6"
            style={{ marginTop: 48 }}
          >
            <Link
              href="/configurateur"
              className="hero-btn-primary font-label uppercase"
              style={{
                background: "#C26348",
                color: "#FFFFFF",
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "0.2em",
                padding: "16px 40px",
                borderRadius: 2,
                border: "1px solid #C26348",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                transition:
                  "background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              Créer mon bandana
            </Link>
            <Link
              href="/collection"
              className="font-body hero-link-ghost"
              style={{
                color: "#9B8070",
                fontSize: 14,
                fontWeight: 300,
                borderBottom: "0.5px solid #9B8070",
                paddingBottom: 4,
                transition: "color 0.3s ease, border-color 0.3s ease",
              }}
            >
              Découvrir →
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* =============================================================
           BADGE "FAIT MAIN" ROTATIF — bas gauche
           ============================================================= */}
      <div
        className="absolute z-10 hidden md:block"
        style={{ bottom: 80, left: "10vw" }}
      >
        <BadgeFaitMain size={80} textColor="#9B8070" strokeColor="#3a2d22" />
      </div>

      {/* =============================================================
           MARQUEE BAS — défilement infini
           ============================================================= */}
      <div
        className="absolute left-0 right-0 z-10 overflow-hidden pointer-events-none"
        style={{ bottom: 0, padding: "16px 0" }}
        aria-hidden
      >
        <div
          className="lundaia-marquee flex whitespace-nowrap"
          style={{
            fontFamily: "var(--font-label)",
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#DDD0B8",
            opacity: 0.4,
          }}
        >
          <span>{MARQUEE_WORDS.repeat(3)}</span>
          <span>{MARQUEE_WORDS.repeat(3)}</span>
          <span>{MARQUEE_WORDS.repeat(3)}</span>
        </div>
      </div>

      {/* =============================================================
           STYLES LOCAUX — keyframes & hover
           ============================================================= */}
      <style>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(-15px); }
        }
        @keyframes slowRotate {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes lundaia-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }

        .hero-blob-1 { animation: float1 8s ease-in-out infinite; }
        .hero-blob-2 { animation: float2 10s ease-in-out infinite reverse; }
        .hero-blob-3 { animation: float1 12s ease-in-out infinite 2s; }

        .hero-bandana {
          animation: slowRotate 6s ease-in-out infinite;
          transform-origin: center center;
          will-change: transform;
        }

        .lundaia-marquee {
          animation: lundaia-marquee 20s linear infinite;
          will-change: transform;
        }

        .hero-btn-primary:hover {
          background: #9B4A34;
          border-color: #9B4A34;
          transform: translateY(-1px);
          box-shadow: 0 18px 42px -22px rgba(155, 74, 52, 0.55);
        }
        .hero-link-ghost:hover {
          color: #C26348;
          border-color: #C26348;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-blob-1, .hero-blob-2, .hero-blob-3,
          .hero-bandana, .lundaia-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
