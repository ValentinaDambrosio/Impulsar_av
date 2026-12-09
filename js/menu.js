/* Menú hamburguesa */
 
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("hamburgerBtn");
  const panel = document.getElementById("navbarPanel");
  if (!btn || !panel) return;

  const navbar = document.querySelector(".navbar");
  const contenedor = navbar.querySelector(".container");
  const logo = navbar.querySelector(".logo");
  const enBarra = navbar.querySelector(".nav-sobre-bar");

  function ubicarSobre() {
    if (!enBarra) return;
    navbar.classList.remove("sobre-en-menu");
    if (getComputedStyle(btn).display === "none") return;

    const estilo = getComputedStyle(contenedor);
    const disponible =
      contenedor.clientWidth -
      parseFloat(estilo.paddingLeft) -
      parseFloat(estilo.paddingRight);
    const espacio = parseFloat(estilo.columnGap) || 20;
    const necesario =
      logo.offsetWidth + enBarra.offsetWidth + Math.max(btn.offsetWidth, 40) + espacio * 2 + 8;

    if (necesario > disponible) navbar.classList.add("sobre-en-menu");
  }

  ubicarSobre();
  window.addEventListener("resize", ubicarSobre);
  window.addEventListener("load", ubicarSobre);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ubicarSobre);
 
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const abierto = panel.classList.toggle("active");
    btn.setAttribute("aria-expanded", abierto);
    btn.innerHTML = abierto
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });
 
  document.addEventListener("click", (e) => {
    const clickAdentro = panel.contains(e.target) || btn.contains(e.target);
    if (!clickAdentro && panel.classList.contains("active")) {
      panel.classList.remove("active");
      btn.setAttribute("aria-expanded", "false");
      btn.innerHTML = '<i class="fas fa-bars"></i>';
    }
  });
});