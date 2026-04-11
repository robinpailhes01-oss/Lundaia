"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { type FormEvent, useState } from "react";

const NAVIGATION = [
  { href: "/collection", label: "Collection" },
  { href: "/configurateur", label: "Configurateur" },
  { href: "/univers", label: "L'univers" },
  { href: "/journal", label: "Journal" },
  { href: "/a-propos", label: "À propos" },
];

const INFORMATIONS = [
  { href: "/cgv", label: "CGV" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/faq", label: "FAQ" },
];

const SOCIAUX = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://tiktok.com", label: "TikTok" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    // Hook d'inscription newsletter à brancher en session ultérieure.
  }

  return (
    <footer
      className="w-full"
      style={{
        background: "#1A1208",
        padding: "80px 0 40px",
        color: "#9B8070",
      }}
    >
      <div className="container-luxury">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {/* ---------- Col 1 · Marque ---------- */}
          <div className="col-span-2 md:col-span-1">
            <p
              className="font-display italic"
              style={{
                color: "#F7F2EA",
                fontSize: 26,
                lineHeight: 1,
              }}
            >
              Lundaïa
            </p>
            <p
              className="font-body font-light"
              style={{
                color: "#9B8070",
                fontSize: 14,
                marginTop: 8,
              }}
            >
              Porte ton intention.
            </p>
            <p
              className="font-body font-light"
              style={{
                color: "#9B8070",
                fontSize: 13,
                lineHeight: 1.7,
                marginTop: 16,
              }}
            >
              Bandanas faits main, chargés de sens. Chaque couleur, une
              intention.
            </p>
          </div>

          {/* ---------- Col 2 · Navigation ---------- */}
          <FooterList label="Navigation" items={NAVIGATION} />

          {/* ---------- Col 3 · Informations ---------- */}
          <FooterList label="Informations" items={INFORMATIONS} />

          {/* ---------- Col 4 · Nous suivre ---------- */}
          <div>
            <FooterLabel>Nous suivre</FooterLabel>
            <ul className="flex flex-col gap-3" style={{ marginTop: 18 }}>
              {SOCIAUX.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link font-body font-light"
                    style={{ fontSize: 14, color: "#9B8070" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <form
              onSubmit={handleSubmit}
              className="flex items-stretch"
              style={{ marginTop: 24 }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (sent) setSent(false);
                }}
                placeholder="Ton email"
                aria-label="Ton email"
                className="font-body font-light flex-1"
                style={{
                  background: "transparent",
                  color: "#F7F2EA",
                  fontSize: 13,
                  padding: "10px 12px",
                  border: "0.5px solid #2C2420",
                  borderRadius: 2,
                  outline: "none",
                }}
              />
              <button
                type="submit"
                aria-label="S'inscrire"
                style={{
                  background: "#C26348",
                  color: "#F7F2EA",
                  padding: "0 14px",
                  border: "0.5px solid #C26348",
                  borderLeft: "none",
                  borderRadius: "0 2px 2px 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  transition: "background 0.3s ease",
                }}
              >
                <ArrowRight size={16} strokeWidth={1.5} />
              </button>
            </form>
            {sent && (
              <p
                className="font-body font-light"
                style={{
                  color: "#DDD0B8",
                  fontSize: 12,
                  marginTop: 10,
                }}
              >
                Merci — on te prévient à la prochaine lune.
              </p>
            )}
          </div>
        </div>

        {/* ---------- Ligne basse ---------- */}
        <div
          className="text-center"
          style={{
            borderTop: "0.5px solid #2C2420",
            marginTop: 64,
            paddingTop: 32,
          }}
        >
          <p
            className="font-body font-light"
            style={{ color: "#9B8070", fontSize: 12 }}
          >
            © 2025 Lundaïa — Fait avec intention en France
          </p>
        </div>
      </div>

      <style>{`
        .footer-link {
          transition: color 0.3s ease;
        }
        .footer-link:hover {
          color: #C26348;
        }
      `}</style>
    </footer>
  );
}

/* ------------------------------------------------------------------ */

function FooterLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="font-label uppercase"
      style={{
        color: "#9B8070",
        fontSize: 10,
        letterSpacing: "0.2em",
        fontWeight: 500,
      }}
    >
      {children}
    </p>
  );
}

function FooterList({
  label,
  items,
}: {
  label: string;
  items: { href: string; label: string }[];
}) {
  return (
    <div>
      <FooterLabel>{label}</FooterLabel>
      <ul className="flex flex-col gap-3" style={{ marginTop: 18 }}>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="footer-link font-body font-light"
              style={{ fontSize: 14, color: "#9B8070" }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
