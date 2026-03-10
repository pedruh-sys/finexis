import { motion } from "framer-motion";
import { useState } from "react";

const ContactSection = () => {
  const [form, setForm] = useState({ nome: "", empresa: "", cargo: "", telefone: "", mensagem: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // placeholder
  };

  const inputClass =
    "w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition";

  return (
    <section id="contact" className="section-darker py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Pronto para escalar a sua operação digital?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Fale diretamente com nossos especialistas e saiba como
              as soluções Finexis podem transformar a tecnologia e os
              pagamentos do seu negócio.
            </p>
            <a
              href="#contact"
              className="btn-primary-gradient inline-block px-7 py-3.5 rounded-lg font-semibold text-primary-foreground"
            >
              Falar com um Especialista
            </a>
          </motion.div>

          {/* Right – form */}
          <motion.div
            className="glass-card glow-border rounded-2xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-2 text-center">
              Conte-nos sobre o seu projeto ou Solicite um contato comercial.
            </h3>
            <p className="text-muted-foreground text-sm text-center mb-6">
              Preencha as informações abaixo. Nossa equipe analisará o seu caso e entrará em contato em até 24 horas úteis.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                className={inputClass}
                placeholder="Nome completo"
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Empresa"
                value={form.empresa}
                onChange={(e) => setForm({ ...form, empresa: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Cargo / Segmento"
                value={form.cargo}
                onChange={(e) => setForm({ ...form, cargo: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Telefone / WhatsApp"
                value={form.telefone}
                onChange={(e) => setForm({ ...form, telefone: e.target.value })}
              />
              <textarea
                className={`${inputClass} min-h-[100px] resize-none`}
                placeholder="Fale brevemente sobre o seu projeto"
                value={form.mensagem}
                onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
              />
              <button
                type="submit"
                className="btn-primary-gradient w-full py-3.5 rounded-lg font-semibold text-primary-foreground mt-2"
              >
                Solicitar Contato
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
