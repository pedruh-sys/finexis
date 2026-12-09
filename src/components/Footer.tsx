import { useState } from "react";
import { Phone, Mail, MessageCircle, ArrowUp, Linkedin, Instagram } from "lucide-react";
import logoFinexis from "@/assets/logo-finexis.png";
import SecurityModal from "@/components/SecurityModal";
import PrivacyModal from "@/components/PrivacyModal";
import TermsModal from "@/components/TermsModal";
import { Link } from "react-router-dom";
import { CookieSettingsLink } from "@/components/CookieConsent";

const Footer = () => {
  const [securityOpen, setSecurityOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border pt-12 pb-6">
      <div className="container mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Logo + CNPJ */}
          <div>
            <div className="flex items-center mb-3">
              <img src={logoFinexis} alt="Finexis" className="h-8" />
            </div>
            {/* <p className="text-muted-foreground text-xs">
              CNPJ: 00.000.000/0000-00
            </p> */}
            <button
              onClick={scrollToTop}
              className="mt-6 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-foreground hover:text-primary transition-colors"
            >
              Voltar ao topo
              <span className="w-7 h-7 rounded-full border border-primary flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-primary" />
              </span>
            </button>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contato</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                contato@finexis.com.br
              </li>
              {/* <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                +55 (00) 0000-0000
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-primary" />
                WhatsApp
              </li> */}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link to="/privacidade" className="hover:text-foreground transition-colors">Políticas de Privacidade</Link></li>
              <li><CookieSettingsLink /></li>
              <li><button onClick={() => setTermsOpen(true)} className="hover:text-foreground transition-colors">Termos de Uso</button></li>
              <li>
                <button onClick={() => setSecurityOpen(true)} className="hover:text-foreground transition-colors">
                  Segurança
                </button>
              </li>
            </ul>
          </div>

          {/* Redes Sociais - oculto temporariamente */}
          {/* <div>
            <h4 className="font-semibold mb-4 text-foreground">Redes Sociais</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div> */}
        </div>

        {/* Bottom bar */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <span>Finexis Payments</span>
          <span>Copyright © 2026 Finexis</span>
        </div>
      </div>

      <SecurityModal open={securityOpen} onOpenChange={setSecurityOpen} />
      <PrivacyModal open={privacyOpen} onOpenChange={setPrivacyOpen} />
      <TermsModal open={termsOpen} onOpenChange={setTermsOpen} />
    </footer>
  );
};

export default Footer;
