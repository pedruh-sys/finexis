import { motion } from "framer-motion";
import { Cloud, ShoppingCart, Rocket, RefreshCw, Truck, Network, Database, Settings } from "lucide-react";

const items = [
  { icon: Cloud, label: "SaaS e Plataformas Digitais" },
  { icon: ShoppingCart, label: "Marketplaces e E-commerces" },
  { icon: Rocket, label: "Startups e Scale-ups" },
  { icon: RefreshCw, label: "Plataformas de Serviços e Recorrência" },
  { icon: Truck, label: "Logística e Distribuição" },
  { icon: Network, label: "Franquias e Redes Digitais" },
  { icon: Database, label: "Sistemas de Gestão Empresarial (ERP)" },
  { icon: Settings, label: "Projetos Tecnológicos Customizados" },
];

const DigitalBusinessSection = () => {
  return (
    <section className="section-darker py-24">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-gradient-red">Negócios Digitais,</span> Tech e Escalabilidade
          </h2>
        </motion.div>

        <div className="flex justify-center gap-6 mb-12">
          <span className="text-primary font-semibold border-b-2 border-primary pb-1 text-sm">
            Negócios Digitais, Tech e Escalabilidade
          </span>
          <span className="text-muted-foreground text-sm">
            Varejo, Serviços e Operações Físicas
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="glass-card rounded-xl p-8 flex flex-col items-center gap-4 hover:shadow-[var(--glow-red)] transition-shadow cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground text-sm leading-relaxed">
            Com a Finexis, sua empresa não precisa contratar tecnologia de um lado e pagamentos de outro.{" "}
            <strong className="text-foreground">
              Desenvolvemos sistemas completos que já nascem com a infraestrutura financeira integrada
            </strong>
            , permitindo que sua operação cresça com mais eficiência, automação e escalabilidade.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default DigitalBusinessSection;
