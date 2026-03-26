import { SECTORS, SITE_SECTIONS } from "@/lib/data";
import * as Icons from "lucide-react";

export default function Sectors() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        {/* Header */}
        <div className="max-w-2xl mb-16 animate-fade-in-up">
          <h2 className="[font-family:var(--font-display)] text-4xl md:text-5xl font-bold text-foreground mb-4">
            {SITE_SECTIONS.sectors.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {SITE_SECTIONS.sectors.subtitle}
          </p>
        </div>

        {/* Grid de Setores */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {SECTORS.map((sector, index) => {
            const IconComponent = Icons[sector.icon as keyof typeof Icons] as any;
            return (
              <div
                key={sector.id}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <div className="bg-card rounded-lg p-6 shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-accent h-full flex flex-col">
                  {/* Icon */}
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/10 text-secondary transition-all duration-300 group-hover:bg-accent/10 group-hover:text-accent group-hover:scale-110">
                    {IconComponent && <IconComponent className="w-6 h-6" />}
                  </div>

                  {/* Name */}
                  <h3 className="[font-family:var(--font-display)] text-lg font-bold text-foreground mb-2">
                    {sector.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-foreground/70 leading-relaxed flex-grow">
                    {sector.description}
                  </p>

                  {/* Accent Line */}
                  <div className="mt-4 h-1 w-6 bg-gradient-to-r from-secondary to-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div className="mt-20 h-px bg-gradient-to-r from-transparent via-muted to-transparent" />
      </div>
    </section>
  );
}
