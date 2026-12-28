/* ============================================================
   Site animações — script.js
   1) Faz as seções aparecerem suavemente ao rolar a página.
   2) Ao tocar num botão de play de exemplo, mostra um aviso
      lembrando de trocar pelo vídeo real. Quando você colocar
      os vídeos de verdade (com controls), pode apagar a parte 2.
   3) Liga a barra embaixo dos shorts à fileira deles: arrastar
      a barra rola os shorts para o lado, e deslizar os shorts
      move a barra junto.
   ============================================================ */

/* ---------- 1) Aparecer ao rolar ---------- */
// IntersectionObserver avisa quando um elemento entra na tela.
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        // Adiciona a classe que o CSS usa para mostrar o elemento
        entrada.target.classList.add("visivel");
        // Depois de aparecer uma vez, não precisa observar mais
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 } // aparece quando 15% do elemento está visível
);

document.querySelectorAll(".revelar").forEach((elemento) => {
  observador.observe(elemento);
});

/* ---------- 2) Play dos exemplos ---------- */
const aviso = document.querySelector("#aviso");
let avisoTimer = null;

function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.add("mostrar");
  // Esconde o aviso sozinho depois de 3 segundos
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => aviso.classList.remove("mostrar"), 3000);
}

document.querySelectorAll(".botao-play").forEach((botao) => {
  botao.addEventListener("click", () => {
    // Se já houver um vídeo real no mesmo cartão, toca/pausa ele;
    // se ainda for o exemplo colorido, só mostra o aviso.
    const cartao = botao.closest("article");
    const video = cartao ? cartao.querySelector("video") : null;

    if (video) {
      if (video.paused) {
        video.play();
        botao.textContent = "❚❚";
        botao.setAttribute("aria-label", "Pausar vídeo");
      } else {
        video.pause();
        botao.textContent = "▶";
        botao.setAttribute("aria-label", "Assistir ao vídeo");
      }
    } else {
      mostrarAviso("Este ainda é um exemplo — troque pelo seu vídeo real no index.html.");
    }
  });
});

/* ---------- 3) Barra de rolagem dos shorts ---------- */
// A fileira dos shorts e a barra que fica embaixo dela
const gradeShorts = document.querySelector("#grade-shorts");
const barraShorts = document.querySelector("#barra-shorts");

if (gradeShorts && barraShorts) {
  // Quanto a fileira ainda pode rolar para o lado, no total.
  // Se for 0, os shorts já cabem todos na tela.
  const maximoQueRola = () =>
    gradeShorts.scrollWidth - gradeShorts.clientWidth;

  // Deslizou os shorts -> a barra acompanha a posição
  function atualizarBarra() {
    const maximo = maximoQueRola();
    const proporcao = maximo > 0 ? gradeShorts.scrollLeft / maximo : 0;
    barraShorts.value = Math.round(proporcao * 1000);
    // Pinta o trilho de roxo até onde já rolou (o CSS usa isto)
    barraShorts.style.setProperty(
      "--preenchido",
      Math.round(proporcao * 100) + "%"
    );
    // Sem nada para rolar, a barra desliga e apaga um pouco
    barraShorts.disabled = maximo <= 0;
  }

  // Arrastou a barra -> a fileira dos shorts rola junto
  barraShorts.addEventListener("input", () => {
    gradeShorts.scrollLeft = (barraShorts.value / 1000) * maximoQueRola();
  });

  gradeShorts.addEventListener("scroll", atualizarBarra, { passive: true });
  // Se a tela mudar de tamanho, confere a barra de novo
  window.addEventListener("resize", atualizarBarra);
  atualizarBarra();
}