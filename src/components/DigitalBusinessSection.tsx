import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, ShoppingCart, Rocket, RefreshCw, Truck, Network, Database, Settings, UtensilsCrossed, Bike, Store, Car, Stethoscope, Building2 } from "lucide-react";

const digitalItems = [
  { icon: Cloud, label: "SaaS e Plataformas Digitais" },
  { icon: ShoppingCart, label: "Marketplaces e E-commerces" },
  { icon: Rocket, label: "Startups e Scale-ups" },
  { icon: RefreshCw, label: "Plataformas de Serviços e Recorrência" },
  { icon: Truck, label: "Logística e Distribuição" },
  { icon: Network, label: "Franquias e Redes Digitais" },
  { icon: Database, label: "Sistemas de Gestão Empresarial (ERP)" },
  { icon: Settings, label: "Projetos Tecnológicos Customizados" },
];

const varejoItems = [
  { icon: UtensilsCrossed, label: "Redes de Alimentação e Fast Food" },
  { icon: Bike, label: "Delivery e Dark Kitchens" },
  { icon: Store, label: "Varejo Físico e Omnichannel" },
  { icon: Car, label: "Centros Automotivos e Oficinas" },
  { icon: Stethoscope, label: "Clínicas e Centros de Atendimento" },
  { icon: Truck, label: "Logística e Distribuição" },
  { icon: Network, label: "Franquias e Redes Multi-lojas" },
  { icon: Building2, label: "Gestão de Condomínios e Facilities" },
];

const tabs = [
  {
    id: "digital",
    title: ["Negócios Digitais,", "Tech e Escalabilidade"],
    subtitle: "Soluções voltadas para empresas digitais que precisam de tecnologia robusta e infraestrutura financeira integrada.",
    items: digitalItems,
    bottomText: (
      <>
        Com a Finexis, sua empresa não precisa contratar tecnologia de um lado e pagamentos de outro.{" "}
        <strong className="text-foreground">
          Desenvolvemos sistemas completos que já nascem com a infraestrutura financeira integrada
        </strong>
        , permitindo que sua operação cresça com mais eficiência, automação e escalabilidade.
      </>
    ),
  },
  {
    id: "varejo",
    title: ["Varejo, Serviços e", "Operações Físicas"],
    subtitle: "Tecnologia aplicada à gestão de empresas que possuem operações físicas e precisam integrar gestão e pagamento.",
    items: varejoItems,
    bottomText: (
      <>
        Com a Finexis, sua empresa não precisa contratar tecnologia de um lado e pagamentos de outro.{" "}
        <strong className="text-foreground">
          Desenvolvemos sistemas completos que já nascem com a infraestrutura financeira integrada
        </strong>
        , permitindo que sua operação cresça com mais eficiência, automação e escalabilidade.
      </>
    ),
  },
];

const DigitalBusinessSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const current = tabs[activeTab];

  return (
    <section className="section-darker py-24">
      <div className="container mx-auto">
        {/* Tabs */}
        <div className="flex items-stretch mb-8">
          {tabs.map((tab, idx) => (
            <div
              key={tab.id}
              className="flex-1 flex flex-col items-center cursor-pointer"
              onClick={() => setActiveTab(idx)}
            >
              <span
                className={`text-sm font-semibold text-center mb-3 transition-colors ${
                  activeTab === idx ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.title[0]}
                <br />
                {tab.title[1]}
              </span>
              <div
                className={`w-full h-1 ${
                  activeTab === idx
                    ? "bg-gradient-to-r from-primary to-accent"
                    : "bg-muted/30"
                }`}
              />
              {activeTab === idx && (
                <p className="text-muted-foreground text-xs text-center max-w-sm mt-3">
                  {tab.subtitle}
                </p>
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {current.items.map((item, i) => (
                <motion.div
                  key={i}
                  className="glass-card rounded-xl p-8 flex flex-col items-center gap-4 hover:shadow-[var(--glow-red)] transition-shadow cursor-pointer group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors text-center">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-12 text-center max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-muted-foreground text-sm leading-relaxed">
                {current.bottomText}
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DigitalBusinessSection;
