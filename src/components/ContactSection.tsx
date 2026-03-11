import { motion } from "framer-motion";
import { useState } from "react";
import { MessageCircle, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const contactSchema = z.object({
  nome: z.string().trim().min(3, "Nome deve ter pelo menos 3 caracteres.").max(100, "Nome muito longo."),
  empresa: z.string().max(100, "Nome da empresa muito longo.").optional().or(z.literal("")),
  email: z.string().trim().email("E-mail inválido.").max(255, "E-mail muito longo."),
  cargo: z.string().max(100, "Cargo muito longo.").optional().or(z.literal("")),
  telefone: z.string().max(30, "Telefone muito longo.").optional().or(z.literal("")),
  mensagem: z.string().max(2000, "Mensagem muito longa (máximo 2000 caracteres).").optional().or(z.literal("")),
});

type FormErrors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

const ContactSection = () => {
  const [form, setForm] = useState({ nome: "", empresa: "", email: "", cargo: "", telefone: "", mensagem: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: FormErrors = {};
      result.error.issues.forEach((err) => {
        const field = err.path[0] as keyof FormErrors;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      toast.error("Por favor, corrija os campos destacados.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("send-contact-email", {
        body: result.data,
      });

      if (error) throw error;

      if ((data as { duplicate?: boolean; message?: string } | null)?.duplicate) {
        toast.info((data as { message?: string }).message || "Seu e-mail já foi registrado e em breve entraremos em contato.");
        return;
      }

      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      setForm({ nome: "", empresa: "", email: "", cargo: "", telefone: "", mensagem: "" });
    } catch (err) {
      console.error("Erro ao enviar:", err);
      const message = err instanceof Error ? err.message : "Erro ao enviar mensagem. Tente novamente.";
      toast.error(message.includes("FunctionsHttpError") ? "Erro ao enviar mensagem. Tente novamente." : message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full bg-[hsl(0,0%,93%)] border rounded-lg px-4 py-3 text-[hsl(0,0%,15%)] text-sm placeholder:text-[hsl(0,0%,45%)] focus:outline-none focus:ring-2 transition ${
      errors[field]
        ? "border-destructive focus:ring-destructive/50"
        : "border-transparent focus:ring-primary/50"
    }`;

  return (
    <section id="contact" className="section-darker py-24">
      <div className="container mx-auto">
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
              o ecossistema Finexis pode transformar a tecnologia e os
              pagamentos do seu negócio.
            </p>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)] text-white px-8 py-4 rounded-full font-semibold text-base transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Falar com um Especialista
            </a>
          </motion.div>

          {/* Right – form */}
          <motion.div
            className="relative rounded-2xl p-[2px] bg-gradient-to-b from-[hsl(350,80%,50%)] via-[hsl(300,70%,45%)] to-[hsl(240,80%,55%)]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-2 text-[hsl(0,0%,10%)]">
                Conte-nos sobre o seu projeto ou Solicite um contato comercial.
              </h3>
              <p className="text-[hsl(0,0%,45%)] text-sm mb-6">
                Preencha as informações abaixo. Nossa equipe analisará o seu cenário e entrará em contato com a melhor solução.
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <input
                    className={inputClass("nome")}
                    placeholder="Nome completo *"
                    value={form.nome}
                    onChange={(e) => { setForm({ ...form, nome: e.target.value }); setErrors((prev) => ({ ...prev, nome: undefined })); }}
                  />
                  {errors.nome && <p className="text-destructive text-xs mt-1">{errors.nome}</p>}
                </div>
                <input
                  className={inputClass("empresa")}
                  placeholder="Empresa"
                  value={form.empresa}
                  onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                />
                <div>
                  <input
                    type="email"
                    className={inputClass("email")}
                    placeholder="E-mail corporativo *"
                    value={form.email}
                    onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors((prev) => ({ ...prev, email: undefined })); }}
                  />
                  {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
                </div>
                <input
                  className={inputClass("cargo")}
                  placeholder="Cargo / Segmento"
                  value={form.cargo}
                  onChange={(e) => setForm({ ...form, cargo: e.target.value })}
                />
                <input
                  className={inputClass("telefone")}
                  placeholder="Telefone / WhatsApp corporativo"
                  value={form.telefone}
                  onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                />
                <div>
                  <textarea
                    className={`${inputClass("mensagem")} min-h-[100px] resize-y`}
                    placeholder="Fale brevemente sobre o seu desafio ou projeto"
                    value={form.mensagem}
                    onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                  />
                  {errors.mensagem && <p className="text-destructive text-xs mt-1">{errors.mensagem}</p>}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-full font-semibold text-white mt-2 bg-gradient-to-r from-[hsl(350,80%,50%)] via-[hsl(300,70%,45%)] to-[hsl(240,80%,55%)] hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Solicitar Contato
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
