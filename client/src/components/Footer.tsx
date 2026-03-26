import { CONTACT, COMPANY, FOUNDER } from "@/lib/data";
import { Mail, Phone, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="[font-family:var(--font-display)] text-lg font-bold mb-4">
              {COMPANY.name}
            </h3>
            <p className="text-background/80 text-sm leading-relaxed">
              {COMPANY.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="[font-family:var(--font-display)] font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#about"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Sobre
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#results"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Resultados
                </a>
              </li>
              <li>
                <a
                  href="#sectors"
                  className="text-background/80 hover:text-background transition-colors"
                >
                  Setores
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="[font-family:var(--font-display)] font-bold mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 text-background/80 hover:text-background transition-colors"
              >
                <Mail className="w-4 h-4" />
                {CONTACT.email}
              </a>
              <a
                href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-background/80 hover:text-background transition-colors"
              >
                <Phone className="w-4 h-4" />
                {CONTACT.whatsapp}
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-background/80 hover:text-background transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-background/20 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-background/70">
          <p>
            © {currentYear} {COMPANY.name}. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido com <span className="text-accent">♥</span> usando React + Vite + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
