import { Button } from "@/components/ui/button";
import { CONTACT, IMAGES, COMPANY, SITE_SECTIONS } from "@/lib/data";
import { Mail, Linkedin } from "lucide-react";

export default function Hero() {
  const handleWhatsApp = () => {
    const url = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;
    window.open(url, "_blank");
  };

  const handleLinkedIn = () => {
    window.open(CONTACT.linkedin, "_blank");
  };

  const handleEmail = () => {
    window.location.href = `mailto:${CONTACT.email}`;
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${IMAGES.heroOffice}')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container py-20 md:py-32">
        <div className="max-w-2xl">
          {/* Logo Koncil */}
          <div className="mb-8 animate-fade-in-up">
            <img
              src={IMAGES.koncilLogo}
              alt="Koncil - Gestão e Governança"
              className="h-20 w-auto"
              loading="lazy"
            />
          </div>

          {/* Main Title */}
          <h1 className="[font-family:var(--font-display)] text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in-up">
            {SITE_SECTIONS.hero.title}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {SITE_SECTIONS.hero.subtitle}
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-foreground/80 mb-12 leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {COMPANY.longDescription}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button
              onClick={handleWhatsApp}
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-300 hover:shadow-lg"
            >
              {SITE_SECTIONS.hero.cta}
            </Button>

            <Button
              onClick={handleLinkedIn}
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/5 px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-300"
            >
              LinkedIn
            </Button>

            <Button
              onClick={handleEmail}
              variant="ghost"
              size="icon"
              className="w-12 h-12 rounded-lg border-2 border-muted hover:bg-muted/10 transition-all duration-300"
              title="Enviar email"
            >
              <Mail className="w-6 h-6" />
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div>
              <div className="text-4xl font-bold text-accent [font-family:var(--font-display)] mb-2">Desde 2016</div>
              <p className="text-sm text-muted-foreground">Transformando Negócios</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent [font-family:var(--font-display)] mb-2">30+</div>
              <p className="text-sm text-muted-foreground">Países</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent [font-family:var(--font-display)] mb-2">$B+</div>
              <p className="text-sm text-muted-foreground">Em Crescimento</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-muted rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
