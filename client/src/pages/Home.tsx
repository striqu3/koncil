import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Expertise from "@/components/Expertise";
import Results from "@/components/Results";
import Sectors from "@/components/Sectors";
import Koncil from "@/components/Koncil";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/**
 * DESIGN SYSTEM - ELEGÂNCIA EXECUTIVA COM FOTOGRAFIA
 * 
 * Tipografia: Cormorant Garamond (serif elegante) + Lato (body legível)
 * Paleta: Branco, cinza-carvão, verde-floresta, cobre/bronze
 * Estilo: Editorial magazine, fotografia como protagonista
 * Animações: Suaves, refinadas, sem excesso
 * Layout: Alternância entre full-width image + texto
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Expertise Section */}
      <section id="expertise">
        <Expertise />
      </section>

      {/* Results Section */}
      <section id="results">
        <Results />
      </section>

      {/* Sectors Section */}
      <section id="sectors">
        <Sectors />
      </section>

      {/* Koncil Section */}
      <section id="koncil">
        <Koncil />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
