import type { Metadata } from "next";

/* ------------------------------------------------------------------
 *  Fontes — self-hosted via @fontsource
 *
 *  Les paquets @fontsource emportent les .woff2 dans le bundle npm
 *  (aucune requête réseau à la build ni au runtime). Cela rend le
 *  site totalement indépendant de Google Fonts et 100 % compatible
 *  avec les environnements restreints (CI, proxy d'entreprise, etc.).
 * ------------------------------------------------------------------ */

// Cormorant Garamond — titres (normal + italic)
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";

// Cinzel — labels, boutons, éléments UI
import "@fontsource/cinzel/400.css";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";

// Jost — corps de texte
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";

import "./globals.css";

import PageTransition from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  title: "Lundaïa — Bijoux & Rituels de lumière",
  description:
    "Lundaïa — l'atelier du bandana de luxe. Chaque pièce est un rituel : une couleur, un chakra, une intention.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
