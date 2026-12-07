// Fica fora do bundle para aplicar o tema antes da primeira pintura.
// Não pode ser inline por causa do CSP (script-src 'self').
(function () {
  try {
    var salvo = localStorage.getItem("theme");
    var prefereEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (salvo === "dark" || (!salvo && prefereEscuro)) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();
