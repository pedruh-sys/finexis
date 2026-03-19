import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroImage1 from "@/assets/hero-image.png";
import heroImage2 from "@/assets/hero_02_img.png";
import heroImage3 from "@/assets/hero_03_img.png";
import heroImage4 from "@/assets/hero_04_img.png";

const allImages = [heroImage1, heroImage2, heroImage3, heroImage4];
const slopeKeyframes = [0, 0, 0, 0, 0, 0.5, 1, 1.5, 2, 2, 2, 2, 2, 2, 1.5, 1, 0.5, 0];
const slopeValues = slopeKeyframes.join(";");
const transitionDuration = 8000;
const autoplayDuration = 10000;
const firstFullDissolveIndex = slopeKeyframes.indexOf(2);
const swapDelay = (firstFullDissolveIndex / (slopeKeyframes.length - 1)) * transitionDuration;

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
  const [bottomIndex, setBottomIndex] = useState(0);
  const [filterActive, setFilterActive] = useState(false);
  const [animationCycle, setAnimationCycle] = useState(0);
  const transitioningRef = useRef(false);
  const currentRef = useRef(0);
  const swapTimeoutRef = useRef<number>();
  const finishTimeoutRef = useRef<number>();

  useEffect(() => {
    allImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const clearTransitionTimers = useCallback(() => {
    if (swapTimeoutRef.current) {
      window.clearTimeout(swapTimeoutRef.current);
    }

    if (finishTimeoutRef.current) {
      window.clearTimeout(finishTimeoutRef.current);
    }
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (transitioningRef.current || index === currentRef.current) return;

      clearTransitionTimers();
      transitioningRef.current = true;
      setBottomIndex(index);
      setFilterActive(true);
      setAnimationCycle((cycle) => cycle + 1);

      swapTimeoutRef.current = window.setTimeout(() => {
        currentRef.current = index;
        setCurrent(index);
      }, swapDelay);

      finishTimeoutRef.current = window.setTimeout(() => {
        setBottomIndex(index);
        setFilterActive(false);
        transitioningRef.current = false;
      }, transitionDuration);
    },
    [clearTransitionTimers],
  );

  useEffect(() => {
    return () => clearTransitionTimers();
  }, [clearTransitionTimers]);

  const next = useCallback(() => {
    const nextIdx = (currentRef.current + 1) % slides.length;
    goTo(nextIdx);
  }, [goTo]);

  const prev = useCallback(() => {
    const prevIdx = (currentRef.current - 1 + slides.length) % slides.length;
    goTo(prevIdx);
  }, [goTo]);

  useEffect(() => {
    const timer = window.setInterval(next, autoplayDuration);
    return () => window.clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <filter id="turbulent-dissolve" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012" />
            <feColorMatrix type="luminanceToAlpha" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0">
                {filterActive ? (
                  <animate
                    key={animationCycle}
                    attributeName="slope"
                    values={slopeValues}
                    dur="8s"
                    repeatCount="1"
                    fill="freeze"
                  />
                ) : null}
              </feFuncA>
            </feComponentTransfer>
            <feComponentTransfer>
              <feFuncA type="discrete" tableValues="0 1" />
            </feComponentTransfer>
            <feGaussianBlur stdDeviation="1" />
            <feComposite operator="in" in="SourceGraphic" />
          </filter>
        </defs>
      </svg>

      <div className="absolute inset-0 z-0">
        <img
          src={slides[bottomIndex].image}
          alt=""
          className="absolute right-0 top-0 h-full w-full object-cover object-right opacity-60 lg:opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="absolute inset-0 z-[1]" style={filterActive ? { filter: "url(#turbulent-dissolve)" } : undefined}>
        <img
          src={slides[current].image}
          alt=""
          className="absolute right-0 top-0 h-full w-full object-cover object-right opacity-60 lg:opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-glow-pulse z-[2]" />

      <div className="container mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="max-w-2xl"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
              ★ {slide.badge}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">{slide.title}</h1>
            <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-lg leading-relaxed">
              {slide.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#ecosystem"
                className="px-7 py-3.5 rounded-full font-semibold text-white bg-gradient-to-r from-primary via-[hsl(320,70%,40%)] to-[hsl(260,80%,50%)] hover:opacity-90 transition-opacity"
              >
                Descubra a Finexis
              </a>
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full font-semibold border-2 border-white/70 text-white hover:border-white transition-colors"
              >
                Fale com especialistas
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-3 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
            aria-label="Slide anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Ir para slide ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 h-2 bg-gradient-to-r from-primary to-[hsl(260,80%,50%)]"
                    : "w-2 h-2 bg-muted-foreground/40 hover:bg-muted-foreground/70"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
            aria-label="Próximo slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
