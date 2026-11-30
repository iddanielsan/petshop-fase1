// A rotação automática começa por escolha do visitante. Focar o destaque pausa a leitura.
const destaque = document.querySelector('#destaque');
const carrossel = new bootstrap.Carousel(destaque, {
  interval: 6500,
  ride: false,
  pause: false,
  keyboard: true
});
const alternar = document.querySelector('#alternar');
const posicao = document.querySelector('#posicao');
const quantidade = destaque.querySelectorAll('.carousel-item').length;
let emRotacao = false;

function atualizarRotacao(ativar) {
  emRotacao = ativar;
  if (ativar) carrossel.cycle();
  else carrossel.pause();
  alternar.textContent = ativar ? 'Pausar rotação' : 'Reproduzir';
  posicao.setAttribute('aria-live', ativar ? 'off' : 'polite');
}

alternar.addEventListener('click', () => atualizarRotacao(!emRotacao));
destaque.querySelector('.carousel-inner').addEventListener('focusin', () => atualizarRotacao(false));
document.querySelector('#anterior').addEventListener('click', () => {
  atualizarRotacao(false);
  carrossel.prev();
});
document.querySelector('#proximo').addEventListener('click', () => {
  atualizarRotacao(false);
  carrossel.next();
});
destaque.addEventListener('slid.bs.carousel', evento => {
  posicao.textContent = `Destaque ${evento.to + 1} de ${quantidade}`;
});
