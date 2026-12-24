'use strict';
/* Menú del celular y modo claro u oscuro. */
(() => {
  const abre = document.querySelector('.abre-menu'), menu = document.getElementById('menu'), raiz = document.documentElement;
  if (abre && menu) {
    const poner = abierto => { abre.setAttribute('aria-expanded', abierto); menu.classList.toggle('abierto', abierto); };
    abre.addEventListener('click', () => poner(abre.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { poner(false); abre.focus(); } });
    menu.addEventListener('click', e => { if (e.target.closest('a')) poner(false); });
  }
  const tema = document.querySelector('.cambia-tema');
  if (tema) {
    const rotular = () => { const claro = raiz.dataset.tema === 'claro'; tema.setAttribute('aria-label', claro ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'); };
    tema.addEventListener('click', () => {
      const claro = raiz.dataset.tema !== 'claro';
      if (claro) raiz.dataset.tema = 'claro'; else delete raiz.dataset.tema;
      try { claro ? localStorage.setItem('lrm.tema', 'claro') : localStorage.removeItem('lrm.tema'); } catch { /* sin almacenamiento */ }
      rotular();
    });
    rotular();
  }
})();
