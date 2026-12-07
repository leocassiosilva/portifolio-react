// Se a seção está na página atual, rola até ela sem recarregar.
// Se não está (ex.: página 404), deixa o link /#secao navegar normalmente.
export function irParaSecao(evento, secao) {
  const elemento = document.getElementById(secao);
  if (!elemento) return;

  evento.preventDefault();
  elemento.scrollIntoView({ behavior: "smooth" });
  window.history.replaceState(null, "", `#${secao}`);
}
