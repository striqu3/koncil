import { KONCIL, IMAGES, SITE_SECTIONS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ExternalLink, CheckCircle } from "lucide-react";

export default function Koncil() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="animate-fade-in-up">
            <img
              src={IMAGES.teamWorkspace}
              alt="Koncil - Equipe de Consultoria"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
              loading="lazy"
            />
          </div>

          {/* Right: Content */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {/* Logo */}
            <div className="mb-8">
              <img
                src={IMAGES.koncilLogo}
                alt="Logo Koncil"
                className="h-16 w-auto"
                loading="lazy"
              />
            </div>

            {/* Title */}
            <h2 className="[font-family:var(--font-display)] text-4xl md:text-5xl font-bold text-foreground mb-4">
              {SITE_SECTIONS.koncil.title}
            </h2>

            {/* Subtitle */}
            <p className="text-lg text-accent font-semibold mb-6">
              {KONCIL.role} • Desde {KONCIL.since}
            </p>

            {/* Description */}
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              {KONCIL.description}
            </p>

            {/* Achievements */}
            <div className="space-y-4 mb-8">
              {KONCIL.achievements.map((achievement, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <p className="text-foreground/80">{achievement}</p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <Button
              onClick={() => window.open(KONCIL.website, "_blank")}
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-lg font-semibold rounded-lg transition-all duration-300 hover:shadow-lg inline-flex items-center gap-2"
            >
              Visite Koncil
              <ExternalLink className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-20 h-px bg-gradient-to-r from-transparent via-muted to-transparent" />
      </div>
    </section>
  );
}
