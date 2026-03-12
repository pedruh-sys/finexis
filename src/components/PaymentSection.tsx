import { motion } from "framer-motion";
import { ArrowRight, CreditCard, PieChart, Zap, ShoppingCart, Database, BarChart3 } from "lucide-react";

const steps = [
  { label: "Transação / Pedido", icon: ShoppingCart, gradient: "from-[hsl(0,85%,50%)] to-[hsl(330,80%,45%)]", glow: "shadow-[0_0_40px_hsl(0,85%,55%/0.7),inset_0_0_20px_hsl(0,85%,70%/0.25)]", border: "border-[3px] border-[hsl(0,85%,60%/0.7)]" },
  { label: "Processamento Integrado", icon: CreditCard, gradient: "from-[hsl(330,80%,45%)] to-[hsl(280,70%,50%)]", glow: "shadow-[0_0_40px_hsl(310,80%,50%/0.7),inset_0_0_20px_hsl(310,80%,65%/0.25)]", border: "border-[3px] border-[hsl(310,80%,60%/0.7)]" },
  { label: "Conciliação Automática", icon: Database, gradient: "from-[hsl(280,70%,50%)] to-[hsl(260,80%,55%)]", glow: "shadow-[0_0_40px_hsl(270,70%,55%/0.7),inset_0_0_20px_hsl(270,70%,65%/0.25)]", border: "border-[3px] border-[hsl(270,70%,60%/0.7)]" },
  { label: "Dashboard Financeiro", icon: BarChart3, gradient: "from-[hsl(260,80%,55%)] to-[hsl(240,80%,60%)]", glow: "shadow-[0_0_40px_hsl(250,80%,60%/0.7),inset_0_0_20px_hsl(250,80%,70%/0.25)]", border: "border-[3px] border-[hsl(250,80%,65%/0.7)]" },
];

const features = [
  {
    icon: CreditCard,
    title: "Múltiplos Meios de Pagamento",
    desc: "Pix, cartões de crédito e débito, com infraestrutura robusta e segura, em um único ponto de integração.",
  },
  {
    icon: PieChart,
    title: "Gestão financeira unificada",
    desc: "Controle centralizado, fluxo de caixa em tempo real, relatórios detalhados de caixa com conciliação automática.",
  },
  {
    icon: Zap,
    title: "Automação e Escala",
    desc: "Automatize cobranças, elimine tarefas manuais, libere sua equipe e escale sua operação sem fricção.",
  },
];

const PaymentSection = () => {
  return (
    <section id="payments" className="section-dark py-24">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">
            Infraestrutura de pagamentos nativa
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-3xl mx-auto">
            A sua plataforma já nasce com motor de pagamentos integrado.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Esqueça as integrações complexas com terceiros. Processamos Pix, cartões e boletos diretamente
            na arquitetura do seu software, garantindo alta conversão e segurança.
          </p>
        </motion.div>

        {/* Process flow */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-3 md:gap-4">
              <span className={`relative bg-gradient-to-r ${step.gradient} ${step.glow} px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap flex items-center gap-2 text-primary-foreground border-2 ${step.border}`}>
                <step.icon className="w-4 h-4" />
                {step.label}
              </span>
              {i < steps.length - 1 && <ArrowRight className="w-4 h-4 text-muted-foreground hidden sm:block" />}
            </div>
          ))}
        </motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="glass-card glow-border rounded-xl p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PaymentSection;
