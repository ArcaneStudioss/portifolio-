const raiz = document.documentElement;
const chave = document.querySelector('.luz');
const cor = document.querySelector('meta[name="theme-color"]');

function aplicar(acesa) {
  if (acesa) raiz.dataset.luz = 'acesa';
  else delete raiz.dataset.luz;
  chave.setAttribute('aria-checked', String(acesa));
  cor.content = acesa ? '#ffffff' : '#000000';
}

aplicar(raiz.dataset.luz === 'acesa');
chave.hidden = false;
chave.addEventListener('click', () => {
  const acesa = raiz.dataset.luz !== 'acesa';
  aplicar(acesa);
  try { localStorage.setItem('luz', acesa ? 'acesa' : 'apagada'); } catch (e) { /* navegação privada */ }
});
