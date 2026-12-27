import "./style.css";

const navbarToggle = document.querySelector(".navbar-toggle");
const navbarMenu = document.querySelector(".navbar-menu");

navbarToggle.addEventListener("click", () => {
  navbarToggle.classList.toggle("active");
  navbarMenu.classList.toggle("active");
});

// Seleciona todos os selects do seu formulário
document.querySelectorAll(".select-wrapper select").forEach((select) => {
  // Quando o usuário clica para abrir (ganha foco)
  select.addEventListener("focus", () => {
    select.parentElement.parentElement.classList.add("expandir-campo");
  });

  // Quando o usuário escolhe a opção ou clica fora (perde o foco)
  select.addEventListener("blur", () => {
    select.parentElement.parentElement.classList.remove("expandir-campo");
  });
});

/*===============ANIMAÇÃO=================*/

// animação de entrada ao rolar a tela, basta por a classe no objeto xuxu
document.addEventListener("DOMContentLoaded", () => {
  const observador = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visivel");
          observador.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1, // Reduzido para disparar com mais facilidade
      rootMargin: "0px 0px -30px 0px",
    },
  );

  // Captura todas as suas classes de animação de uma vez
  const seletor =
    ".animar-subir, .subir-agora, .deslizar-direita, .deslizar-esquerda, .efeito-correnteza, .correntezasuave";

  const elementosParaAnimar = document.querySelectorAll(seletor);

  elementosParaAnimar.forEach((elemento) => observador.observe(elemento));
});
