import { CONTACT, SITE_SECTIONS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, ExternalLink } from "lucide-react";

export default function Contact() {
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
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 animate-fade-in-up">
          <h2 className="[font-family:var(--font-display)] text-4xl md:text-5xl font-bold text-foreground mb-4">
            {SITE_SECTIONS.contact.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {SITE_SECTIONS.contact.subtitle}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {/* WhatsApp */}
          <div
            className="group animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="bg-card rounded-lg p-8 shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-accent text-center h-full flex flex-col items-center justify-center">
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-lg bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="[font-family:var(--font-display)] text-xl font-bold text-foreground mb-2">
                WhatsApp
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Mensagem rápida
              </p>
              <Button
                onClick={handleWhatsApp}
                className="bg-accent hover:bg-accent/90 text-accent-foreground w-full transition-all duration-300"
              >
                Enviar Mensagem
              </Button>
            </div>
          </div>

          {/* Email */}
          <div
            className="group animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="bg-card rounded-lg p-8 shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-accent text-center h-full flex flex-col items-center justify-center">
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-lg bg-secondary/10 text-secondary transition-all duration-300 group-hover:bg-secondary/20 group-hover:scale-110">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="[font-family:var(--font-display)] text-xl font-bold text-foreground mb-2">
                Email
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                {CONTACT.email}
              </p>
              <Button
                onClick={handleEmail}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground w-full transition-all duration-300"
              >
                Enviar Email
              </Button>
            </div>
          </div>

          {/* LinkedIn */}
          <div
            className="group animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="bg-card rounded-lg p-8 shadow-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-accent text-center h-full flex flex-col items-center justify-center">
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                <Linkedin className="w-8 h-8" />
              </div>
              <h3 className="[font-family:var(--font-display)] text-xl font-bold text-foreground mb-2">
                LinkedIn
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Conectar profissionalmente
              </p>
              <Button
                onClick={handleLinkedIn}
                className="bg-primary hover:bg-primary/90 text-primary-foreground w-full transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                Visitar Perfil
                <ExternalLink className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <p className="text-muted-foreground">
            Disponível para consultoria estratégica, planejamento de negócios e transformação digital.
          </p>
        </div>
      </div>
    </section>
  );
}
