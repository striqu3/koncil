import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { CONTACT, IMAGES } from "@/lib/data";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsApp = () => {
    const url = `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;
    window.open(url, "_blank");
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const navItems = [
    { label: "Sobre", id: "about" },
    { label: "Serviços", id: "services" },
    { label: "Resultados", id: "results" },
    { label: "Setores", id: "sectors" },
    { label: "Contato", id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={IMAGES.koncilLogoIcon}
            alt="Koncil"
            className="h-8 w-auto"
            loading="lazy"
          />
          <span className="[font-family:var(--font-display)] text-xl font-bold text-foreground hidden sm:inline">
            Koncil
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-foreground/70 hover:text-foreground transition-colors duration-300 font-medium text-sm"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Button
            onClick={handleWhatsApp}
            className="bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-2 rounded-lg transition-all duration-300"
          >
            Conversar
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
          <div className="container py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-2 text-foreground/70 hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-300 font-medium"
              >
                {item.label}
              </button>
            ))}
            <Button
              onClick={handleWhatsApp}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-4"
            >
              Conversar
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
