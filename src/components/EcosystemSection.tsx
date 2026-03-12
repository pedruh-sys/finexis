import { motion } from "framer-motion";
import { Monitor, CreditCard, Settings, Globe } from "lucide-react";

const cards = [
  { icon: Monitor, title: "Desenvolver sistemas sob medida" },
  { icon: CreditCard, title: "Integrar pagamentos digital diretamente na plataforma" },
  { icon: Settings, title: "Automatizar cobranças, recebimentos e gestão financeira" },
  { icon: Globe, title: "Operar tudo dentro de um único ecossistema tecnológico" },
];

const EcosystemSection = () => {
  return (
    <section id="ecosystem" className="section-darker py-24">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Diferencial do <span className="text-gradient-red">Ecossistema Finexis</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A Finexis Software desenvolve sistemas e plataformas digitais personalizados para diferentes modelos de negócio,
            unificando tecnologia e gestão financeira em uma única plataforma.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="glass-card glow-border rounded-xl p-6 text-center hover:scale-[1.03] transition-transform"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                <card.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="text-foreground font-medium leading-snug">{card.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;
