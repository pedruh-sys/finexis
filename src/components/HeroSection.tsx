import { motion } from "framer-motion";
import heroImage from "@/assets/hero-image.png";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Full background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt=""
          className="absolute right-0 top-0 h-full w-full object-cover object-right opacity-60 lg:opacity-80"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Glow effect */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-glow-pulse z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
            Finexis Software
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Infraestrutura tecnológica{" "}
            <span className="text-gradient-red">para empresas que querem escalar.</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
            Desenvolvemos sistemas, plataformas e soluções digitais com infraestrutura de
            pagamentos integrada, permitindo que empresas cresçam, automatizem processos e
            operem com escalabilidade.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#ecosystem"
              className="btn-primary-gradient px-7 py-3.5 rounded-lg font-semibold text-primary-foreground"
            >
              Descubra a Finexis
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-lg font-semibold border border-border hover:border-primary/50 text-foreground transition-all hover:bg-secondary"
            >
              Fale com especialistas
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
