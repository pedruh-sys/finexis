import { motion } from "framer-motion";
import heroImage from "@/assets/hero-image.png";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background glow */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-glow-pulse" />
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <motion.div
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

        {/* Right */}
        <motion.div
          className="relative flex justify-center lg:justify-end"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px] scale-75 animate-glow-pulse" />
          <img
            src={heroImage}
            alt="Finexis payment interface"
            className="relative z-10 w-full max-w-2xl rounded-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
