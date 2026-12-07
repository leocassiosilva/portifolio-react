import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import { irParaSecao } from "../../utils/rolagem";

const itensMenu = [
  { rotulo: "Início", secao: "inicio" },
  { rotulo: "Sobre", secao: "sobre" },
  { rotulo: "Tecnologias", secao: "tecnologias" },
  { rotulo: "Projetos", secao: "projetos" },
  { rotulo: "Artigos", secao: "artigos" },
  { rotulo: "Experiência", secao: "experiencia" },
  { rotulo: "Contato", secao: "contato" },
];

function LinksMenu({ aoClicar }) {
  return itensMenu.map(({ rotulo, secao }) => (
    <a
      key={secao}
      href={`/#${secao}`}
      onClick={(evento) => {
        irParaSecao(evento, secao);
        aoClicar?.();
      }}
      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
    >
      {rotulo}
    </a>
  ));
}

function Navbar() {
  const [aberto, setAberto] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-primary text-black dark:text-white shadow-md"
      aria-label="Navegação principal"
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">
            Leocassio
          </Link>

          <div className="hidden md:flex gap-6 text-lg items-center">
            <LinksMenu />
            <ThemeToggle />
          </div>

          <button
            type="button"
            className="md:hidden"
            onClick={() => setAberto(!aberto)}
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={aberto}
          >
            {aberto ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {aberto && (
        <div className="md:hidden bg-secondary dark:bg-secondary-dark text-black dark:text-white px-4 pb-4 flex flex-col items-center gap-4 text-lg">
          <LinksMenu aoClicar={() => setAberto(false)} />
          <ThemeToggle />
        </div>
      )}
    </nav>
  );
}

export default Navbar;
