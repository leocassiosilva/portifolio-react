import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ExperienciaCard from "./ExperienciaCard";

const ESPACO_ENTRE_CARDS = 24; // equivale ao gap-6 do Tailwind

function ExperienciaCarousel({ itens }) {
  const trilhaRef = useRef(null);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(true);

  const atualizarBotoes = useCallback(() => {
    const trilha = trilhaRef.current;
    if (!trilha) return;
    const deslocamentoMaximo = trilha.scrollWidth - trilha.clientWidth;
    setPodeVoltar(trilha.scrollLeft > 4);
    setPodeAvancar(trilha.scrollLeft < deslocamentoMaximo - 4);
  }, []);

  useEffect(() => {
    atualizarBotoes();
    window.addEventListener("resize", atualizarBotoes);
    return () => window.removeEventListener("resize", atualizarBotoes);
  }, [atualizarBotoes]);

  function rolar(direcao) {
    const trilha = trilhaRef.current;
    const card = trilha?.querySelector("[data-card]");
    if (!trilha || !card) return;
    const passo = card.offsetWidth + ESPACO_ENTRE_CARDS;
    trilha.scrollBy({ left: direcao * passo, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div
        ref={trilhaRef}
        onScroll={atualizarBotoes}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Experiências profissionais"
      >
        {itens.map((exp) => (
          <div
            key={`${exp.empresa}-${exp.periodo}`}
            data-card
            className="flex snap-start shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <ExperienciaCard
              empresa={exp.empresa}
              cargo={exp.cargo}
              periodo={exp.periodo}
              atividades={exp.atividades}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          type="button"
          onClick={() => rolar(-1)}
          disabled={!podeVoltar}
          aria-label="Experiência anterior"
          className="p-2 rounded-full border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors"
        >
          <ChevronLeft size={24} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => rolar(1)}
          disabled={!podeAvancar}
          aria-label="Próxima experiência"
          className="p-2 rounded-full border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-colors"
        >
          <ChevronRight size={24} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default ExperienciaCarousel;
