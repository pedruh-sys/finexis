import { useState, useRef } from "react";
import { motion } from "framer-motion";
import antesImg from "@/assets/antes.png";
import depoisImg from "@/assets/depois.png";

const BeforeAfterSection = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, x)));
  };

  return (
    <section className="section-dark py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-3xl mx-auto">
            Sua operação tem desafios únicos, e a tecnologia precisa acompanhá-los.
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Saiba como nossas plataformas digitais e escaláveis, respeitando as regras do negócio da
            sua empresa para entregar eficiência operacional máxima e controle total.
          </p>
        </motion.div>

        <motion.div
          ref={containerRef}
          className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden cursor-col-resize select-none aspect-video"
          onMouseMove={(e) => handleMove(e.clientX)}
          onTouchMove={(e) => handleMove(e.touches[0].clientX)}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          {/* After (full width behind) */}
          <img src={depoisImg} alt="Depois" className="absolute inset-0 w-full h-full object-cover" />

          {/* Before (clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <img src={antesImg} alt="Antes" className="absolute inset-0 w-full h-full object-cover" style={{ width: containerRef.current?.offsetWidth || '100%' }} />
          </div>

          {/* Slider line */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-primary z-10"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
              <span className="text-primary-foreground text-xs font-bold">⇔</span>
            </div>
          </div>

          {/* Labels */}
          <span className="absolute top-4 left-4 bg-primary/80 text-primary-foreground text-xs font-bold px-3 py-1 rounded-full z-20">
            Antes
          </span>
          <span className="absolute top-4 right-4 bg-accent/80 text-accent-foreground text-xs font-bold px-3 py-1 rounded-full z-20">
            Depois
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfterSection;
