# Portfólio

Meu site pessoal, com projetos, artigos publicados e experiência profissional.

Acesse em: <https://leocassio-silva.vercel.app>

## Stack

- React 19 (Create React App)
- Tailwind CSS
- Framer Motion
- Deploy na Vercel

## Rodando localmente

```bash
npm install
npm start
```

O site abre em <http://localhost:3000>.

Para gerar a versão de produção:

```bash
npm run build
```

## Estrutura

- `src/components/pages/Home.js`: página única com todas as seções. Projetos, experiências e tecnologias ficam em listas no topo do arquivo.
- `src/components/layout/`: navbar, rodapé e cards.
- `public/`: `index.html` com as meta tags, `sitemap.xml`, `robots.txt` e a imagem de preview (`og-image.png`).
- `vercel.json`: cabeçalhos de segurança.
