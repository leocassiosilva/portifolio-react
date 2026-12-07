import { motion } from "framer-motion";

function ExperienciaCard({ empresa, cargo, periodo, atividades }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="bg-white dark:bg-card-dark shadow-md p-4 rounded hover:shadow-xl"
    >
      <h3 className="font-semibold text-lg">{empresa}</h3>
      <p className="font-medium mb-1">{cargo}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{periodo}</p>

      <ul className="text-gray-600 dark:text-gray-300 text-sm space-y-1 list-disc pl-5">
        {atividades.map((atividade) => (
          <li key={atividade}>{atividade}</li>
        ))}
      </ul>
    </motion.div>
  );
}

export default ExperienciaCard;
