import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoFinexis from "@/assets/logo-finexis.png";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: "Início", href: "#hero" },
    { label: "Sistema", href: "#ecosystem" },
    { label: "Payments", href: "#payments" },
    { label: "Contato", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        <a href="#hero" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-gradient-red">✕</span>
          <span className="text-xl font-bold text-foreground">Finexis</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-primary-gradient px-5 py-2.5 rounded-lg text-sm font-semibold text-primary-foreground"
          >
            Descubra a Finexis
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-card border-t border-border/50 px-4 pb-6 pt-2 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary-gradient px-5 py-2.5 rounded-lg text-sm font-semibold text-primary-foreground text-center"
          >
            Descubra a Finexis
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
