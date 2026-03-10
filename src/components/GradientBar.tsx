import logoFinexis from "@/assets/logo-finexis.png";

const GradientBar = () => {
  return (
    <div className="w-full bg-gradient-to-r from-[hsl(350,80%,45%)] via-[hsl(300,70%,40%)] to-[hsl(240,80%,50%)] py-3">
      <div className="container mx-auto px-4 flex items-center justify-center gap-3">
        <img src={logoFinexis} alt="Finexis" className="h-5 w-auto" />
        <span className="text-sm font-semibold text-white tracking-wide">
          Finexis Software
        </span>
        <span className="text-white/60">|</span>
        <span className="text-sm text-white/90">
          Engenharia de Software e Plataformas Digitais
        </span>
      </div>
    </div>
  );
};

export default GradientBar;
