import { FOUNDER, IMAGES, SITE_SECTIONS } from "@/lib/data";

export default function About() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="animate-fade-in-up">
            <img
              src={IMAGES.rafaelPhoto}
              alt={FOUNDER.name}
              className="rounded-lg shadow-lg w-full h-auto object-cover"
              loading="lazy"
            />
          </div>

          {/* Right: Content */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {/* Subtitle */}
            <p className="text-accent font-semibold text-lg mb-2">
              {SITE_SECTIONS.founder.subtitle}
            </p>

            {/* Title */}
            <h2 className="[font-family:var(--font-display)] text-4xl md:text-5xl font-bold text-foreground mb-6">
              {FOUNDER.name}
            </h2>

            {/* Bio */}
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              {FOUNDER.longBio}
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <div className="text-3xl font-bold text-accent [font-family:var(--font-display)] mb-2">
                  {FOUNDER.yearsExperience}+
                </div>
                <p className="text-sm text-muted-foreground">Anos de Experiência</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent [font-family:var(--font-display)] mb-2">
                  3
                </div>
                <p className="text-sm text-muted-foreground">Setores Principais</p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-accent to-secondary rounded-full mb-8" />

            {/* Values */}
            <div className="space-y-3">
              <p className="text-foreground/80">
                <span className="font-semibold text-accent">Disciplina, Foco e Superação</span> - Valores que aplica tanto na vida profissional quanto pessoal
              </p>
              <p className="text-foreground/80">
                <span className="font-semibold text-accent">Equilíbrio e Saúde</span> - Leitor assíduo e praticante de corrida de rua, participando de meias maratonas
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-20 h-px bg-gradient-to-r from-transparent via-muted to-transparent" />
      </div>
    </section>
  );
}
