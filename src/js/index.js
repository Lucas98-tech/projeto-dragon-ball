const botoes = document.querySelectorAll('.botao');
const personagens = document.querySelectorAll('.personagem');

function selecionar(indice) {
  if (!personagens[indice]) return;
  botoes.forEach((botao, i) => {
    botao.classList.toggle('selecionado', i === indice);
    botao.setAttribute('aria-pressed', String(i === indice));
  });
  personagens.forEach((painel, i) => {
    painel.classList.toggle('selecionado', i === indice);
  });
}

botoes.forEach((botao, i) => botao.addEventListener('click', () => selecionar(i)));
selecionar(0);
