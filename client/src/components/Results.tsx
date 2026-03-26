import { RESULTS, SITE_SECTIONS, IMAGES } from "@/lib/data";
import { useEffect, useRef, useState } from "react";

interface CounterState {
  [key: string]: number;
}

export default function Results() {
  const [counters, setCounters] = useState<CounterState>({});
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    RESULTS.forEach((result) => {
      const metric = result.metric;
      const isPercentage = metric.includes("%");
      const isPlus = metric.includes("+");
      const numericValue = parseInt(metric.replace(/[^0-9]/g, ""));

      if (isNaN(numericValue)) return;

      let currentValue = 0;
      const increment = Math.ceil(numericValue / 50);
      const interval = setInterval(() => {
        currentValue += increment;
        if (currentValue >= numericValue) {
          currentValue = numericValue;
          clearInterval(interval);
        }
        setCounters((prev) => ({
          ...prev,
          [result.id]: currentValue,
        }));
      }, 20);
    });
  };

  const formatMetric = (resultId: string, currentValue: number) => {
    const result = RESULTS.find((r) => r.id === resultId);
    if (!result) return "";

    const isPercentage = result.metric.includes("%");
    const isPlus = result.metric.includes("+");
    const hasPlus = result.metric.includes("+");

    let formatted = currentValue.toString();
    if (isPercentage) formatted += "%";
    if (isPlus) formatted = "+" + formatted;

    return formatted;
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: `url('${IMAGES.businessGrowth}')`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />

      {/* Content */}
      <div className="relative z-10 container">
        {/* Header */}
        <div className="max-w-2xl mb-16 animate-fade-in-up">
          <h2 className="[font-family:var(--font-display)] text-4xl md:text-5xl font-bold text-foreground mb-4">
            {SITE_SECTIONS.results.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {SITE_SECTIONS.results.subtitle}
          </p>
        </div>

        {/* Grid de Resultados */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESULTS.map((result, index) => (
            <div
              key={result.id}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="bg-card/80 backdrop-blur-sm rounded-lg p-8 shadow-sm border border-border/50 transition-all duration-300 hover:shadow-lg hover:bg-card h-full">
                {/* Metric */}
                <div className="metric-large mb-4 [font-family:var(--font-display)] text-accent">
                  {counters[result.id] !== undefined
                    ? formatMetric(result.id, counters[result.id])
                    : result.metric}
                </div>

                {/* Description */}
                <p className="[font-family:var(--font-display)] text-lg font-semibold text-foreground mb-2">
                  {result.description}
                </p>

                {/* Period */}
                <p className="text-sm text-muted-foreground">
                  {result.period}
                </p>

                {/* Accent Line */}
                <div className="mt-6 h-1 w-8 bg-gradient-to-r from-accent to-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
