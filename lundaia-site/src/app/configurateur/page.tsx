"use client";

import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StepsBar from "@/components/configurateur/StepsBar";
import SidebarRecap from "@/components/configurateur/SidebarRecap";
import EtapeFormat from "@/components/configurateur/EtapeFormat";
import EtapeCouleur from "@/components/configurateur/EtapeCouleur";
import EtapeCharms from "@/components/configurateur/EtapeCharms";
import EtapeRecap from "@/components/configurateur/EtapeRecap";
import EtapeCommande from "@/components/configurateur/EtapeCommande";
import { useConfigurateurStore } from "@/lib/store";

const STEP_TRANSITION = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: 0.35, ease: "easeOut" },
} as const;

export default function ConfigurateurPage() {
  const etape = useConfigurateurStore((s) => s.etape);
  const format = useConfigurateurStore((s) => s.format);
  const couleurId = useConfigurateurStore((s) => s.couleurId);
  const nextEtape = useConfigurateurStore((s) => s.nextEtape);
  const prevEtape = useConfigurateurStore((s) => s.prevEtape);

  /** Peut-on avancer à l'étape suivante ? */
  const canNext =
    etape === 1
      ? format !== null
      : etape === 2
        ? couleurId !== null
        : etape === 3
          ? true
          : etape === 4
            ? true
            : false; // étape 5 = submit du formulaire

  const nextLabel =
    etape === 4 ? "Passer à la commande →" : "Continuer →";

  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "100vh",
          background: "#F7F2EA",
          paddingTop: 80,
        }}
      >
        <div className="container-luxury" style={{ paddingTop: 48 }}>
          <StepsBar etapeActuelle={etape} />
        </div>

        <section style={{ padding: "48px 0 96px" }}>
          <div
            className="container-luxury"
            style={{
              display: "grid",
              gap: 48,
              gridTemplateColumns: "minmax(0,1fr)",
            }}
          >
            <div
              className="configurateur-grid"
              style={{
                display: "grid",
                gap: 48,
              }}
            >
              {/* ---------- Zone active ---------- */}
              <div style={{ minHeight: 520 }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={etape}
                    initial={STEP_TRANSITION.initial}
                    animate={STEP_TRANSITION.animate}
                    exit={STEP_TRANSITION.exit}
                    transition={STEP_TRANSITION.transition}
                  >
                    {etape === 1 && <EtapeFormat />}
                    {etape === 2 && <EtapeCouleur />}
                    {etape === 3 && <EtapeCharms />}
                    {etape === 4 && <EtapeRecap />}
                    {etape === 5 && <EtapeCommande />}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* ---------- Sidebar récap ---------- */}
              {etape !== 5 && (
                <div>
                  <SidebarRecap
                    onNext={nextEtape}
                    onPrev={prevEtape}
                    canNext={canNext}
                    nextLabel={nextLabel}
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <style>{`
        @media (min-width: 1024px) {
          .configurateur-grid {
            grid-template-columns: minmax(0, 1fr) 320px;
            align-items: start;
          }
        }
      `}</style>
    </>
  );
}
