import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, type Purpose } from "@/lib/consent";
import { openCookieSettings, savePreferences, startConsentUpdates } from "@/lib/consent-events";

const purposes: Purpose[] = ["analytics", "advertising"];

export const CookieSettingsLink = () => (
  <Button variant="link" className="h-auto p-0 text-xs text-muted-foreground" onClick={openCookieSettings}>
    Configurações de cookies
  </Button>
);

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const location = useLocation();
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

  useEffect(() => {
    const stopUpdates = startConsentUpdates();
    let active = true;
    const refresh = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setMarketing(readChoice("advertising") === "granted");
      void needsAnswer(purposes).then((needed) => { if (active) setVisible(needed); });
    };
    const open = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setMarketing(readChoice("advertising") === "granted");
      setSettings(true);
      setVisible(true);
    };
    refresh();
    const stopRefresh = onConsentChange(refresh);
    window.addEventListener("finexis-cookie-settings", open);
    return () => {
      active = false;
      stopUpdates(); stopRefresh();
      window.removeEventListener("finexis-cookie-settings", open);
    };
  }, []);

  const save = (analysis: boolean, advertising: boolean) => {
    savePreferences(analysis, advertising);
    setVisible(false); setSettings(false);
  };

  return (
    <>
      {location.pathname !== "/" && location.pathname !== "/privacidade" && !visible && (
        <div className="px-6 py-4 text-center"><CookieSettingsLink /></div>
      )}
      <AnimatePresence>
        {visible && (
          <motion.section
            aria-label="Preferências de cookies"
            initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}
            className={location.pathname === "/privacidade" ? "sticky bottom-0 z-[100] p-4 md:p-6" : "fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"}
          >
            <div className="max-w-4xl mx-auto bg-card border border-border rounded-2xl p-5 md:p-6 shadow-2xl max-h-[85dvh] overflow-y-auto">
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold mb-2">Política de Cookies</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Contamos visitas sem identificar você. Se aceitar, também medimos cliques.
                    Com sua autorização, usamos cookies para análise de desempenho e marketing, incluindo publicidade personalizada.
                    Isso nos ajuda a melhorar o site e medir nossa publicidade.{" "}
                    <Link to="/privacidade" className="underline text-foreground">Política de Privacidade</Link>.
                  </p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => save(false, false)} aria-label="Fechar e recusar cookies opcionais" className="shrink-0 h-8 w-8">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              {settings && (
                <div className="space-y-4 border-t border-border mt-4 pt-4 text-sm">
                  <div className="flex justify-between gap-4"><span>Estritamente necessários</span><span className="text-muted-foreground">Sempre ativos</span></div>
                  <p className="text-xs text-muted-foreground">Necessários para a hospedagem e o acesso ao sistema. Contamos visitas sem identificar você.</p>
                  {gpc && <p className="text-xs text-muted-foreground">O sinal de privacidade do seu navegador está ativo. Os cookies opcionais permanecem desativados.</p>}
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="cookie-analytics">Análise e desempenho <span className="block text-xs text-muted-foreground">Fornecidos por Finexis, Lovable e tags de análise gerenciadas pelo Google Tag Manager.</span></label>
                    <Switch id="cookie-analytics" checked={analytics && !gpc} disabled={gpc} onCheckedChange={setAnalytics} />
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="cookie-marketing">Marketing e publicidade <span className="block text-xs text-muted-foreground">Tags de publicidade gerenciadas pelo Google Tag Manager; Google e Meta quando configurados.</span></label>
                    <Switch id="cookie-marketing" checked={marketing && !gpc} disabled={gpc} onCheckedChange={setMarketing} />
                  </div>
                  <Button variant="outline" onClick={() => save(analytics, marketing)} className="w-full">Salvar preferências</Button>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                <Button variant="outline" className="h-auto min-h-10 whitespace-normal" onClick={() => save(false, false)}>Recusar cookies opcionais</Button>
                <Button variant="outline" className="h-auto min-h-10 whitespace-normal" onClick={() => save(true, true)}>Aceitar todos</Button>
              </div>
              <Button variant="link" className="w-full text-muted-foreground mt-1" onClick={() => setSettings(true)}>Personalizar preferências</Button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

export default CookieConsent;