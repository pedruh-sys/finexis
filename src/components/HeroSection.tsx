import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroImage1 from "@/assets/hero-image.png";
import heroImage2 from "@/assets/hero_02_img.png";
import heroImage3 from "@/assets/hero_03_img.png";
import heroImage4 from "@/assets/hero_04_img.png";

const allImages = [heroImage1, heroImage2, heroImage3, heroImage4];

const slides = [
  {
    image: heroImage1,
    badge: "Finexis Software",
    title: (
      <>
        Infraestrutura tecnológica <span className="text-gradient-red">para empresas que querem escalar.</span>
      </>
    ),
    description:
      "Desenvolvemos sistemas, plataformas e soluções digitais com infraestrutura de pagamentos integrada, permitindo que empresas cresçam, automatizem processos e operem com escalabilidade.",
  },
  {
    image: heroImage2,
    badge: "Ecossistema Tecnológico B2B",
    title: (
      <>
        Automação inteligente <span className="text-gradient-red">para dar escala ao seu negócio.</span>
      </>
    ),
    description:
      "Reduza a complexidade técnica e os custos operacionais. Nossas soluções assumem fluxos repetitivos e financeiros, liberando seu time para focar em estratégia e resultados.",
  },
  {
    image: heroImage3,
    badge: "Ecossistema Tecnológico B2B",
    title: (
      <>
        Tecnologia arquitetada <span className="text-gradient-red">para suportar o seu crescimento.</span>
      </>
    ),
    description:
      "Seu sistema evolui junto com a sua empresa. Desenvolvemos soluções flexíveis e seguras, preparadas para atender novos processos e altos volumes de transações sem limitações técnicas.",
  },
  {
    image: heroImage4,
    badge: "Ecossistema Tecnológico B2B",
    title: (
      <>
        Suporte técnico contínuo, <span className="text-gradient-red">24/7. Com especialistas reais.</span>
      </>
    ),
    description:
      "Operações financeiras e tecnológicas não podem parar. Oferecemos monitoramento e atendimento dedicado para garantir a estabilidade e a segurança que o seu negócio exige.",
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [nextIndex, setNextIndex] = useState<number | null>(null);
  const [bottomIndex, setBottomIndex] = useState(0);
  const [filterActive, setFilterActive] = useState(false);

  const transitioningRef = useRef(false);
  const currentRef = useRef(0);
  const slopeRef = useRef<SVGFEFuncAElement>(null);
  const rafRef = useRef<number>();

  // Preload images
  useEffect(() => {
    allImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const runDissolve = useCallback((index: number) => {
    if (transitioningRef.current || index === currentRef.current) return;

    transitioningRef.current = true;

    setBottomIndex(index);
    setFilterActive(true);

    slopeRef.current?.setAttribute("slope", "50");

    const startTime = performance.now();
    const duration = 1200;

    const tick = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const slope = 50 * (1 - eased);

      slopeRef.current?.setAttribute("slope", String(slope));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentRef.current = index;
        setCurrent(index);
        setBottomIndex(index);
        setFilterActive(false);
        transitioningRef.current = false;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const goTo = useCallback((index: number) => {
    if (index === currentRef.current) return;
    setNextIndex(index);
  }, []);

  const next = useCallback(() => {
    const nextIdx = (currentRef.current + 1) % slides.length;
    goTo(nextIdx);
  }, [goTo]);

  const prev = useCallback(() => {
    const prevIdx = (currentRef.current - 1 + slides.length) % slides.length;
    goTo(prevIdx);
  }, [goTo]);

  useEffect(() => {
    const timer = setInterval(next, 10000);
    return () => clearInterval(timer);
  }, [next]);

  const activeIndex = nextIndex ?? current;
  const slide = slides[activeIndex];

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* SVG FILTER */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <filter id="ink-dissolve">
            <feTurbulence type="fractalNoise" baseFrequency=".015" numOctaves="4" />
            <feColorMatrix type="luminanceToAlpha" />
            <feComponentTransfer>
              <feFuncA ref={slopeRef} type="linear" slope="50" />
            </feComponentTransfer>
            <feComponentTransfer>
              <feFuncA type="discrete" tableValues="0 1" />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="1.5" />
            <feComposite operator="in" in="SourceGraphic" />
          </filter>
        </defs>
      </svg>

      {/* BOTTOM IMAGE */}
      <div className="absolute inset-0 z-0">
        <img
          src={slides[bottomIndex].image}
          alt=""
          className="absolute right-0 top-0 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* TOP IMAGE COM DISSOLVE */}
      <div className="absolute inset-0 z-[1]" style={filterActive ? { filter: "url(#ink-dissolve)" } : undefined}>
        <img
          src={slides[current].image}
          alt=""
          className="absolute right-0 top-0 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* CONTENT */}
      <div className="container mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="max-w-2xl"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.6 }}
            onAnimationStart={() => {
              if (nextIndex !== null) {
                runDissolve(nextIndex);
              }
            }}
            onAnimationComplete={() => {
              if (nextIndex !== null) {
                setNextIndex(null);
              }
            }}
          >
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
              ★ {slide.badge}
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">{slide.title}</h1>

            <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
              {slide.description}
            </p>

            <div className="flex flex-wrap gap-4">
              <a className="px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-primary via-[hsl(320,70%,40%)] to-[hsl(260,80%,50%)]">
                Descubra a Finexis
              </a>

              <a className="px-7 py-3.5 rounded-full font-semibold border-2 border-white/70 text-white">
                Fale com especialistas
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* NAV */}
        <div className="flex items-center gap-3 mt-10">
          <button onClick={prev} className="w-10 h-10 border flex items-center justify-center">
            <ChevronLeft />
          </button>

          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={i === current ? "w-8 h-2 bg-primary" : "w-2 h-2 bg-gray-400"}
            />
          ))}

          <button onClick={next} className="w-10 h-10 border flex items-center justify-center">
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
