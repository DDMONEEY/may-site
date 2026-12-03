// Troque aqui o número do WhatsApp (com 55 e DDD).
const WHATS = '5541995154452';
const MSG = 'Oi, May! Vim pelo site e quero conversar sobre as minhas redes sociais.';
const wa = t => `https://wa.me/${WHATS}?text=${encodeURIComponent(t)}`;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
$$('[data-wa]').forEach(a => a.href = wa(a.dataset.wa || MSG));

// Lupa: passeia sozinha até alguém mexer nela.
const cena = $('#cena');
let tocou = false, visivel = true;
const mover = (x, y) => { cena.style.setProperty('--x', x + '%'); cena.style.setProperty('--y', y + '%'); };
const seguir = e => {
  const r = cena.getBoundingClientRect();
  tocou = true; cena.classList.add('tocou');
  mover((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100);
};
cena.addEventListener('pointermove', seguir);
cena.addEventListener('pointerdown', seguir);
new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) passear(); }).observe(cena);
let rodando = false;
function passear() {
  if (rodando || calmo || tocou) return;
  rodando = true;
  requestAnimationFrame(function q(t) {
    if (tocou || !visivel) { rodando = false; return; }
    mover(46 + Math.sin(t / 2100) * 13, 38 + Math.sin(t / 1500) * 7);
    requestAnimationFrame(q);
  });
}

// Abas
const abas = $$('[role=tab]');
function abrir(i, foco) {
  abas.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; $('#p' + k).classList.toggle('on', k === i); });
  if (foco) abas[i].focus();
}
abas.forEach((b, i) => {
  b.onclick = () => abrir(i);
  b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) abrir((i + d + 3) % 3, true); };
});
abrir(0);

// Laudo
const NOMES = ['Social Media', 'Design Avulso', 'Storymaker e Videomaker'];
const TEXTOS = [
  'Falta estratégia antes do post. Pautas, copy e calendário prontos tiram esse peso da sua semana.',
  'A ideia já existe. Falta uma peça bem resolvida e coerente com o resto da marca.',
  'Falta roteiro e edição. Com a sequência estruturada, gravar fica bem mais simples.'
];
const caixas = $$('.pistas input');
function laudo() {
  const m = caixas.filter(c => c.checked);
  $('#laudo-n').textContent = m.length + (m.length === 1 ? ' pista' : ' pistas');
  if (!m.length) {
    $('#laudo-t').textContent = 'Caso em aberto';
    $('#laudo-d').textContent = 'Marque pelo menos uma pista e eu indico por onde começar.';
    $('#laudo-b').href = wa(MSG); return;
  }
  const s = [...new Set(m.map(c => +c.dataset.s))];
  $('#laudo-t').textContent = s.map(i => NOMES[i]).join(' + ');
  $('#laudo-d').textContent = s.map(i => TEXTOS[i]).join(' ');
  $('#laudo-b').href = wa('Oi, May! Fiz o laudo no seu site. Minhas pistas:\n' + m.map(c => '- ' + c.nextElementSibling.textContent).join('\n') + '\nO laudo indicou: ' + s.map(i => NOMES[i]).join(' + '));
  abrir(s[0]);
}
caixas.forEach(c => c.onchange = laudo); laudo();

// Fio ligando as provas
const mural = $('#mural'), fio = $('.fio');
function tracar() {
  const p = [...mural.querySelectorAll('a')].map(a => {
    const deslocado = new DOMMatrix(getComputedStyle(a).transform);
    return [a.offsetLeft + a.offsetWidth / 2, a.offsetTop + deslocado.f + 1];
  });
  fio.firstElementChild.setAttribute('d', 'M' + p.map(v => v.join(' ')).join(' L'));
}
new ResizeObserver(tracar).observe(mural);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { fio.classList.add('on'); o.disconnect(); } }, { threshold: .15 }).observe(mural);
