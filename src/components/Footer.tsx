import { useState } from "react";
import logoFinexis from "@/assets/logo-finexis.png";
import SecurityModal from "@/components/SecurityModal";

const Footer = () => {
  const [securityOpen, setSecurityOpen] = useState(false);

  return (
    <footer className="border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <img src={logoFinexis} alt="Finexis" className="h-8" />
            </div>
            <p className="text-muted-foreground text-sm">
              Infraestrutura tecnológica e financeira para empresas digitais.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Contato</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>contato@finexis.com.br</li>
              <li>+55 (11) 9999-9999</li>
              <li>WhatsApp</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Termos de Uso</a></li>
              <li>
                <button onClick={() => setSecurityOpen(true)} className="hover:text-foreground transition-colors">
                  Segurança
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Redes Sociais</h4>
            <div className="flex gap-4 text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
          Copyright © 2026 Finexis. Todos os direitos reservados.
        </div>
      </div>

      <SecurityModal open={securityOpen} onOpenChange={setSecurityOpen} />
    </footer>
  );
};

export default Footer;
