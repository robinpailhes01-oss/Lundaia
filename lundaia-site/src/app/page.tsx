"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Manifeste from "@/components/home/Manifeste";
import CollectionGrid from "@/components/home/CollectionGrid";
import Processus from "@/components/home/Processus";
import Temoignages from "@/components/home/Temoignages";
import UniversTeaser from "@/components/home/UniversTeaser";
import CTAFinal from "@/components/home/CTAFinal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Manifeste />
        <CollectionGrid />
        <Processus />
        <Temoignages />
        <UniversTeaser />
        <CTAFinal />
      </main>
      <Footer />
    </>
  );
}
