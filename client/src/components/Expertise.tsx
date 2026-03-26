import { EXPERTISE, SITE_SECTIONS } from "@/lib/data";
import * as Icons from "lucide-react";

export default function Expertise() {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        {/* Header */}
        <div className="max-w-2xl mb-16 animate-fade-in-up">
          <h2 className="[font-family:var(--font-display)] text-4xl md:text-5xl font-bold text-foreground mb-4">
            {SITE_SECTIONS.expertise.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {SITE_SECTIONS.expertise.subtitle}
          </p>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {EXPERTISE.map((item, index) => {
            const IconComponent = Icons[item.icon as keyof typeof Icons] as any;
            return (
              <div
                key={item.id}
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-card rounded-lg p-8 shadow-sm border-l-4 border-l-accent transition-all duration-300 hover:shadow-lg hover:border-l-secondary h-full">
                  {/* Icon */}
                  <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-lg bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
                    {IconComponent && <IconComponent className="w-7 h-7" />}
                  </div>

                  {/* Title */}
                  <h3 className="[font-family:var(--font-display)] text-xl font-bold text-foreground mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-foreground/70 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Accent Line */}
                  <div className="mt-6 h-1 w-12 bg-gradient-to-r from-accent to-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
