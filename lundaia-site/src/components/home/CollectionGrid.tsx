"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PRODUITS } from "@/lib/data";
import { fadeUp, inViewOptions, staggerParent } from "@/lib/motion";
import ProductCard from "@/components/collection/ProductCard";

export default function CollectionGrid() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, inViewOptions);

  const featured = PRODUITS.filter((p) => p.featured);

  return (
    <section
      ref={ref}
      className="w-full"
      style={{ background: "#F7F2EA", padding: "120px 0" }}
    >
      <div className="container-luxury">
        {/* ---------- Header ---------- */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="section-label">
            La collection
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display italic text-charcoal"
            style={{
              fontSize: "clamp(36px, 5vw, 52px)",
              lineHeight: 1.1,
              marginTop: 12,
            }}
          >
            La collection
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="font-body font-light text-muted"
            style={{ fontSize: 16, marginTop: 12 }}
          >
            Chaque pièce, une intention
          </motion.p>
        </motion.div>

        {/* ---------- Grille ---------- */}
        <motion.div
          variants={staggerParent}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          style={{ marginTop: 64 }}
        >
          {featured.map((produit) => (
            <ProductCard key={produit.slug} produit={produit} />
          ))}
        </motion.div>

        {/* ---------- Lien bas ---------- */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex justify-center"
          style={{ marginTop: 48 }}
        >
          <Link href="/collection" className="link-ghost">
            Voir toute la collection →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
