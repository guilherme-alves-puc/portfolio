const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero: o corte entre front e back segue o mouse; o slider cobre toque e teclado.
const hero = document.querySelector('.hero');
const costura = hero.querySelector('.costura input');
const mover = x => {
  hero.style.setProperty('--x', x + '%');
  costura.value = x;
};
mover(matchMedia('(max-width: 900px)').matches ? 97 : 58);
costura.addEventListener('input', () => mover(+costura.value));
if (!calmo) {
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.target.closest('.costura')) return;
    const r = hero.getBoundingClientRect();
    // o corte é inclinado (±2%), então compensa pela altura para ele passar sob o cursor
    mover((e.clientX - r.left) / r.width * 100 - 2 + 4 * (e.clientY - r.top) / r.height);
  });
}

// Elementos magnéticos: puxados um pouco na direção do cursor, voltam ao sair.
if (!calmo && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.magnetico').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * .25}px ${(e.clientY - r.top - r.height / 2) * .25}px`;
    });
    el.addEventListener('pointerleave', () => el.style.translate = '');
  });
}

// Brinquedos: reagem ao clique no botão e ao mouse entrar na linha do projeto.
const brincar = (id, acao) => {
  const botao = document.querySelector(id);
  botao.addEventListener('click', acao);
  botao.closest('.projeto').addEventListener('pointerenter', e => e.pointerType === 'mouse' && acao());
};

// Duno: janelas do prédio
const predio = document.querySelector('.predio');
predio.innerHTML = '<i></i>'.repeat(25);
const sortear = () => [...predio.children].forEach(j => j.classList.toggle('acesa', Math.random() < .4));
sortear();
brincar('#duno', sortear);
predio.addEventListener('pointerover', e => {
  if (e.pointerType === 'mouse' && e.target.tagName === 'I') e.target.classList.toggle('acesa');
});

// Hosply: pilha de enxoval
const pilha = document.querySelector('.pilha');
const conta = document.querySelector('.conta');
brincar('#hosply', () => {
  if (pilha.children.length >= 7) pilha.replaceChildren();
  pilha.append(document.createElement('i'));
  conta.textContent = pilha.children.length;
});

// Dedo de Peixe: esmalte da caneca
const dedo = document.querySelector('#dedo');
const esmaltes = ['#2E4A7D', '#F6F5F1', '#7A2E2A', '#C9A063', '#10332A'];
let esmalte = 0;
brincar('#dedo', () => {
  esmalte = (esmalte + 1) % esmaltes.length;
  dedo.style.setProperty('--esmalte', esmaltes[esmalte]);
});
