import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const estiloLink =
  "flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors";

function ProjetoCard({ titulo, descricao, tecnologias, demo, repositorio }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white dark:bg-card-dark shadow-md rounded-lg overflow-hidden hover:shadow-xl flex flex-col"
    >
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-lg mb-2">{titulo}</h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 flex-grow">
          {descricao}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tecnologias.map((tecnologia) => (
            <span
              key={tecnologia}
              className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded-full"
            >
              {tecnologia}
            </span>
          ))}
        </div>

        {(demo || repositorio) && (
          <div className="flex gap-4 mt-auto">
            {repositorio && (
              <a
                href={repositorio}
                target="_blank"
                rel="noopener noreferrer"
                className={estiloLink}
                aria-label={`Código de ${titulo} no GitHub`}
              >
                <Github size={18} aria-hidden="true" />
                Código
              </a>
            )}
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className={estiloLink}
                aria-label={`Demo de ${titulo}`}
              >
                <ExternalLink size={18} aria-hidden="true" />
                Demo
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default ProjetoCard;
