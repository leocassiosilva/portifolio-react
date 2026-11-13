import { useEffect } from 'react';

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Francisco Leocassio da Silva",
  "url": "https://leocassio-silva.vercel.app/",
  "jobTitle": "Desenvolvedor Backend",
  "description": "Desenvolvedor Backend com foco em Python, Django REST Framework e FastAPI, além de QA e automação de testes. Disponível para oportunidades CLT e freelance.",
  "sameAs": [
    "https://www.linkedin.com/in/leocassio-silva/",
    "https://github.com/leocassiosilva"
  ],
  "knowsAbout": [
    "Desenvolvimento Backend",
    "Automação de Testes",
    "React",
    "JavaScript",
    "Python",
    "Django",
    "Django REST Framework",
    "FastAPI",
    "Selenium",
    "Node.js",
    "PostgreSQL",
    "MongoDB"
  ]
};

export default function SeoSchema() {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return null;
}
