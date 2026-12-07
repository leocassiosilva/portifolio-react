import { useState } from "react";
import { Moon, Sun } from "lucide-react";

function temaAtual() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function ThemeToggle() {
  const [tema, setTema] = useState(temaAtual);

  function alternarTema() {
    const novo = tema === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", novo === "dark");
    localStorage.setItem("theme", novo);
    setTema(novo);
  }

  return (
    <button
      type="button"
      onClick={alternarTema}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 transition-all hover:scale-110"
      aria-label={tema === "light" ? "Ativar modo escuro" : "Ativar modo claro"}
    >
      {tema === "light"
        ? <Moon size={22} className="text-gray-900" aria-hidden="true" />
        : <Sun size={22} className="text-yellow-300" aria-hidden="true" />
      }
    </button>
  );
}
