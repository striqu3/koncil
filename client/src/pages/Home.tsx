import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Results from "@/components/Results";
import Sectors from "@/components/Sectors";
import Koncil from "@/components/Koncil";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

/**
 * DESIGN SYSTEM - ELEGÂNCIA EXECUTIVA COM FOTOGRAFIA
 * 
 * Foco: Koncil (empresa de consultoria) como protagonista
 * Apresentação: Rafael Klein como proprietário/conselheiro com 21+ anos
 * 
 * Tipografia: Cormorant Garamond (serif elegante) + Lato (body legível)
 * Paleta: Branco, cinza-carvão, verde-floresta, cobre/bronze
 * Estilo: Editorial magazine, fotografia como protagonista
 * Animações: Suaves, refinadas, sem excesso
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section - Koncil */}
      <Hero />

      {/* About Section - Rafael Klein */}
      <section id="about">
        <About />
      </section>

      {/* Services Section - Koncil */}
      <section id="services">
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

      {/* About Koncil Section */}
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
