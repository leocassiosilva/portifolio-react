import { useEffect } from "react";
import { motion } from "framer-motion";
import ilustracao from "../../assets/img/Programming-rafiki.png";
import curriculoPDF from "../../assets/curriculo/francisco_leocassio.pdf";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { DiJava } from "react-icons/di";
import {
  SiDjango, SiJavascript, SiNodedotjs, SiPostgresql, SiPython,
  SiHtml5, SiCss3, SiMongodb, SiMysql, SiReact, SiGit, SiDocker, SiTailwindcss,
  SiFastapi, SiSelenium
} from "react-icons/si";
import ArtigoCard from "../layout/ArtigoCard";
import SectionDivider from "../layout/SectionDivider";
import ExperienciaCarousel from "../layout/ExperienciaCarousel";
import ProjetoCard from "../layout/ProjetoCard";
import { irParaSecao } from "../../utils/rolagem";

const tecnologias = [
  { name: "Python", icon: <SiPython /> },
  { name: "Django", icon: <SiDjango /> },
  { name: "FastAPI", icon: <SiFastapi /> },
  { name: "Selenium", icon: <SiSelenium /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "React", icon: <SiReact /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Java", icon: <DiJava /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "HTML", icon: <SiHtml5 /> },
  { name: "CSS", icon: <SiCss3 /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Git", icon: <SiGit /> },
  { name: "Docker", icon: <SiDocker /> },
];

const projetos = [
  {
    titulo: "Portfólio Pessoal",
    descricao: "Este site. Feito com React e Tailwind CSS, com tema escuro e animações com Framer Motion.",
    tecnologias: ["React", "Tailwind CSS", "Framer Motion"],
    repositorio: "https://github.com/leocassiosilva/portifolio-react",
  },
  {
    titulo: "LicitApi",
    descricao: "API para automatizar o download e a extração de dados de certidões exigidas em processos licitatórios.",
    tecnologias: ["Python", "Django", "Selenium"],
  },
  {
    titulo: "Sistema de Gerenciamento de Orientações",
    descricao: "Plataforma web para gestão e acompanhamento de orientações acadêmicas e projetos.",
    tecnologias: ["Python", "Django"],
  },
  {
    titulo: "NossaVaga",
    descricao: "Plataforma web para divulgação de vagas de estágios e empregos, conectando empresas e candidatos.",
    tecnologias: ["Python", "Django", "PostgreSQL"],
  },
  {
    titulo: "MonEmotion",
    descricao: "Plataforma web para monitoramento de emoções, auxiliando no acompanhamento da saúde mental.",
    tecnologias: ["Python", "Django", "JavaScript"],
  },
  {
    titulo: "Bewell",
    descricao: "Protótipo mobile para auxiliar pessoas em crises de ansiedade com técnicas de relaxamento.",
    tecnologias: ["React Native", "Node.js"],
    repositorio: "https://github.com/leocassiosilva/BeWell",
  },
  {
    titulo: "Mineração de Texto",
    descricao: "Sistema de mineração de texto para extrair informações de certidões federais e estaduais em processos licitatórios.",
    tecnologias: ["Python", "Selenium", "NLP"],
  },
  {
    titulo: "Web Scraping Automação",
    descricao: "Scripts com Selenium para coletar dados de sites e automatizar tarefas repetitivas no navegador.",
    tecnologias: ["Python", "Selenium", "Django"],
  },
];

const experiencias = [
  {
    empresa: "Pechinchou",
    cargo: "Desenvolvedor Back-end (Django)",
    periodo: "Fev 2026 – Atual",
    atividades: [
      "Desenvolvimento de microsserviços e endpoints com Django REST Framework",
      "Manutenção e evolução de aplicações web com Django",
      "Integração e consumo de serviços",
      "Automação de testes",
    ],
  },
  {
    empresa: "Novadata",
    cargo: "Desenvolvedor Back-end (Python | Django)",
    periodo: "Set 2023 – Out 2025",
    atividades: [
      "Desenvolvimento de APIs RESTful com Python, Django REST Framework e FastAPI",
      "Automação de testes e processos web com Selenium",
      "Modelagem e otimização de consultas em PostgreSQL/SQL",
      "Versionamento com Git/GitHub e entregas em squads Scrum",
    ],
  },
  {
    empresa: "Novadata",
    cargo: "Estagiário Back-end (Python | Django)",
    periodo: "Jun 2022 – Set 2023",
    atividades: [
      "Implementação de scripts de automação e extração de dados com Selenium WebDriver",
      "Apoio no desenvolvimento e na implementação de APIs REST",
      "Versionamento de código com Git/GitHub",
    ],
  },
  {
    empresa: "NADIC (Núcleo de Análise de Dados e Inteligência Computacional)",
    cargo: "Bolsista Desenvolvedor de Software (Full Stack)",
    periodo: "Nov 2020 – Mai 2022",
    atividades: [
      "Construção e integração de APIs RESTful com Python e Django em projetos acadêmicos e de pesquisa",
      "Desenvolvimento de rotinas de Web Scraping",
      "Desenvolvimento de funcionalidades com Django REST Framework",
    ],
  },
];

function Home() {
  useEffect(() => {
    const secao = window.location.hash.slice(1);
    if (secao) document.getElementById(secao)?.scrollIntoView();
  }, []);

  return (
    <div className="w-full">
      <section
        id="inicio"
        className="flex flex-col md:flex-row items-center justify-center gap-16 px-10 py-8 min-h-[80vh]"
      >
        <div className="md:w-1/2 flex justify-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center md:text-left"
          >
            <p className="text-lg text-blue-600 dark:text-blue-400 font-medium mb-2">
              Olá, meu nome é
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Leocassio Silva
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-4">
              Desenvolvedor Backend | QA &amp; Automação de Testes
            </h2>

            <p className="text-lg max-w-xl mb-6 text-gray-700 dark:text-gray-300">
              Desenvolvo APIs com <strong>Python, Django REST Framework e
              FastAPI</strong> e faço automação de testes e de processos web com
              Selenium.
            </p>

            <div className="flex justify-center md:justify-start items-center space-x-4 mb-6">
              <motion.a
                href={curriculoPDF}
                download="francisco_leocassio.pdf"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg inline-flex items-center transition-colors"
                aria-label="Baixar currículo em PDF"
              >
                <svg
                  className="fill-current w-4 h-4 mr-2"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M13 8V2H7v6H2l8 8 8-8h-5zM0 18h20v2H0v-2z" />
                </svg>
                <span>Baixar Currículo</span>
              </motion.a>

              <motion.a
                href="#contato"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 font-bold py-2 px-6 rounded-lg hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 transition-colors"
                onClick={(evento) => irParaSecao(evento, "contato")}
              >
                Contato
              </motion.a>
            </div>

            <div className="flex justify-center md:justify-start items-center space-x-4">
              <a
                href="https://github.com/leocassiosilva"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Leocassio"
                className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:scale-110 transition-all"
              >
                <Github size={28} aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/leocassio-silva/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Leocassio"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-700 dark:hover:text-blue-400 hover:scale-110 transition-all"
              >
                <Linkedin size={28} aria-hidden="true" />
              </a>

              <a
                href="mailto:leocassiosilva1234@gmail.com"
                aria-label="Enviar email"
                className="text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:scale-110 transition-all"
              >
                <Mail size={28} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="md:w-1/3 flex justify-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={ilustracao}
              alt="Ilustração de programador trabalhando no computador"
              width={400}
              height={400}
              fetchPriority="high"
              className="transition-transform duration-300 hover:scale-110"
            />
          </motion.div>
        </div>
      </section>

      <SectionDivider />

      <section
        id="sobre"
        className="flex flex-col justify-center px-10 py-10 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Sobre Mim</h2>

          <p className="text-lg mb-4 leading-relaxed">
            Sou desenvolvedor backend e trabalho principalmente com{" "}
            <strong>Python, Django REST Framework e FastAPI</strong>. No dia a
            dia desenvolvo APIs REST, integro serviços e escrevo testes
            automatizados. Também trabalho bastante com{" "}
            <strong>Selenium</strong> e web scraping, como na LicitApi, que baixa
            e extrai dados de certidões usadas em licitações.
          </p>

          <p className="text-lg mb-4 leading-relaxed">
            Uso <strong>PostgreSQL e MySQL</strong> no trabalho. Fora do backend,
            venho estudando <strong>JavaScript, Node.js, React e React
            Native</strong>.
          </p>

          <p className="text-lg leading-relaxed">
            Sou formado em <strong>Análise e Desenvolvimento de Sistemas</strong>{" "}
            pelo IFRN, licenciado em <strong>Computação</strong> pela UFERSA e
            pós-graduado em Docência para a Educação Profissional e Tecnológica.
            Falo português (nativo) e inglês (básico).
          </p>
        </motion.div>
      </section>

      <SectionDivider />

      <section
        id="tecnologias"
        className="flex flex-col justify-center px-10 py-10 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Tecnologias</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {tecnologias.map((tech) => (
              <motion.div
                key={tech.name}
                whileHover={{ scale: 1.1, y: -4 }}
                className="flex flex-col items-center gap-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-3xl">{tech.icon}</span>
                <span className="text-sm font-medium">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <SectionDivider />

      <section id="projetos" className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold mb-3 text-center">Projetos</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
            Projetos pessoais, acadêmicos e de trabalho
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projetos.map((projeto) => (
              <ProjetoCard
                key={projeto.titulo}
                titulo={projeto.titulo}
                descricao={projeto.descricao}
                tecnologias={projeto.tecnologias}
                demo={projeto.demo}
                repositorio={projeto.repositorio}
              />
            ))}
          </div>
        </motion.div>
      </section>

      <SectionDivider />

      <section id="artigos" className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold mb-3 text-center">
            Produção Acadêmica
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8">
            Artigos publicados em eventos científicos
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ArtigoCard
              titulo='A máquina e as relações líquidas em "Her"'
              evento="Exposição Científica, Tecnológica e Cultural (EXPOTEC 2018)"
              link="https://memoria.ifrn.edu.br/bitstream/handle/1044/1808/ANAIS%20-%20Expotec%20Pau%20dos%20ferros%202018%20-%20baixares%20%281%29.pdf?sequence=1&isAllowed=y"
            />

            <ArtigoCard
              titulo="Análise das dificuldades na aprendizagem de programação no curso de Análise e Desenvolvimento de Sistemas do IFRN/Pau dos Ferros"
              evento="Anais do XIV Encontro Unificado de Computação do Piauí e XI Simpósio de Sistemas de Informação do Piauí (ENUCOMPI 2021)"
              link="https://doi.org/10.5753/enucompi.2021.17752"
            />

            <ArtigoCard
              titulo="Bewell: Protótipo mobile para auxiliar pessoas em crises de ansiedade"
              evento="Anais do V Encontro de Computação do Oeste Potiguar (ECOP 2022)"
              link="https://periodicos.ufersa.edu.br/index.php/ecop/article/view/11829/11170"
            />

            <ArtigoCard
              titulo="Ampliando as Oportunidades por Meio do Desenvolvimento de Competências Técnicas Com Programação Aplicada: Um relato de Experiência"
              evento="Anais do V Encontro de Computação do Oeste Potiguar (ECOP 2022)"
              link="https://periodicos.ufersa.edu.br/index.php/ecop/article/view/11824/11164"
            />

            <ArtigoCard
              titulo="Mineração de Texto para extrair informações de certidões federais e estaduais solicitadas em processos licitatórios"
              evento="Anais do V Encontro de Computação do Oeste Potiguar (ECOP 2022)"
              link="https://periodicos.ufersa.edu.br/index.php/ecop/article/view/11845/11163"
            />

            <ArtigoCard
              titulo="MonEmotion: uma proposta de plataforma web para o monitoramento de emoções"
              evento="Anais do VI Encontro de Computação do Oeste Potiguar (ECOP 2023)"
              link="https://periodicos.ufersa.edu.br/index.php/ecop/article/view/12218/11390"
            />

            <ArtigoCard
              titulo="NossaVaga: Proposta de uma Plataforma Web para divulgação de vagas de estágios e empregos"
              evento="Anais do VI Encontro de Computação do Oeste Potiguar (ECOP 2023)"
              link="https://periodicos.ufersa.edu.br/index.php/ecop/article/view/12219/11389"
            />
          </div>
        </motion.div>
      </section>

      <SectionDivider />

      <section id="experiencia" className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold text-center mb-8">
            Experiência Profissional
          </h2>
          <ExperienciaCarousel itens={experiencias} />
        </motion.div>
      </section>

      <SectionDivider />

      <section id="contato" className="max-w-4xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold text-center mb-3">Contato</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-10">
            Estou aberto a vagas CLT e a trabalhos freelance. O jeito mais rápido de falar comigo é por e-mail.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <motion.a
              href="mailto:leocassiosilva1234@gmail.com"
              whileHover={{ scale: 1.05, y: -4 }}
              className="flex flex-col items-center gap-3 bg-white dark:bg-card-dark p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <Mail size={32} className="text-red-500" aria-hidden="true" />
              <span className="font-semibold">E-mail</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                leocassiosilva1234@gmail.com
              </span>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/leocassio-silva/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -4 }}
              className="flex flex-col items-center gap-3 bg-white dark:bg-card-dark p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <Linkedin size={32} className="text-blue-600" aria-hidden="true" />
              <span className="font-semibold">LinkedIn</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                /in/leocassio-silva
              </span>
            </motion.a>

            <motion.a
              href="https://github.com/leocassiosilva"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -4 }}
              className="flex flex-col items-center gap-3 bg-white dark:bg-card-dark p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <Github size={32} aria-hidden="true" />
              <span className="font-semibold">GitHub</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                /leocassiosilva
              </span>
            </motion.a>
          </div>

          <div className="text-center">
            <motion.a
              href="mailto:leocassiosilva1234@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors text-lg"
            >
              <Send size={20} aria-hidden="true" />
              Enviar E-mail
            </motion.a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

export default Home;
