import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const COOKIE_CONSENT_KEY = "finexis_cookie_consent";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      // Small delay so it doesn't flash on page load
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "all");
    setVisible(false);
  };

  const handleAcceptEssential = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "essential");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto bg-card border border-border rounded-2xl p-5 md:p-6 shadow-2xl shadow-black/40">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground mb-1.5">
                  🍪 Política de Cookies
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Utilizamos cookies para melhorar sua experiência, manter sua sessão ativa e analisar o uso do site.
                  Ao clicar em "Aceitar todos", você concorda com o uso de todos os cookies.
                  Você pode optar apenas pelos cookies essenciais necessários para o funcionamento do site.
                </p>
              </div>
              <button
                onClick={handleAcceptEssential}
                className="text-muted-foreground hover:text-foreground transition-colors shrink-0 mt-0.5"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mt-4">
              <button
                onClick={handleAcceptEssential}
                className="px-5 py-2 rounded-lg text-sm font-medium border border-border text-foreground hover:bg-secondary transition-colors"
              >
                Apenas essenciais
              </button>
              <button
                onClick={handleAcceptAll}
                className="px-5 py-2 rounded-lg text-sm font-medium text-primary-foreground btn-primary-gradient"
              >
                Aceitar todos
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
