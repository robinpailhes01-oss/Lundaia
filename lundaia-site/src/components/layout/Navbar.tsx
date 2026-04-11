"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { href: "/collection", label: "Collection" },
  { href: "/configurateur", label: "Configurateur" },
  { href: "/univers", label: "L'univers" },
  { href: "/a-propos", label: "À propos" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;
  const logoColor = solid ? "#2C2420" : "#F7F2EA";
  const iconColor = solid ? "#2C2420" : "#F7F2EA";

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 w-full"
        style={{
          background: scrolled ? "#F7F2EA" : "transparent",
          transition: "background 0.4s ease, box-shadow 0.4s ease",
          boxShadow: scrolled ? "0 1px 0 rgba(221,208,184,0.6)" : "none",
        }}
      >
        <div className="container-luxury flex items-center justify-between py-5">
          {/* ---------- Logo ---------- */}
          <Link
            href="/"
            className="relative z-10 font-display italic text-[24px] tracking-tight"
            style={{
              color: logoColor,
              transition: "color 0.4s ease",
            }}
          >
            Lundaïa
          </Link>

          {/* ---------- Liens desktop ---------- */}
          <nav className="hidden md:flex items-center gap-10">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[11px] font-medium uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-terra"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ---------- Actions droite ---------- */}
          <div className="hidden md:flex items-center gap-6">
            <button
              type="button"
              aria-label="Panier"
              className="flex items-center justify-center transition-colors duration-300 hover:text-terra"
              style={{ color: iconColor }}
            >
              <ShoppingBag size={18} strokeWidth={1.25} />
            </button>
            <Link
              href="/configurateur"
              className="font-label text-[11px] font-medium uppercase tracking-[0.2em] text-white bg-terra hover:bg-terra-deep rounded-[2px] px-5 py-[10px] transition-all duration-300 hover:-translate-y-[1px]"
            >
              Créer
            </Link>
          </div>

          {/* ---------- Burger mobile ---------- */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex items-center justify-center relative z-10"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            style={{ color: iconColor, transition: "color 0.4s ease" }}
          >
            {mobileOpen ? (
              <X size={22} strokeWidth={1.25} />
            ) : (
              <Menu size={22} strokeWidth={1.25} />
            )}
          </button>
        </div>
      </header>

      {/* ---------- Drawer mobile ---------- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden bg-cream"
          >
            <div className="container-luxury h-full flex flex-col justify-center gap-8 pt-20">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display italic font-light text-[40px] leading-[1.1] text-charcoal"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.45 }}
                className="mt-8"
              >
                <Link
                  href="/configurateur"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary"
                >
                  Créer mon bandana
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
