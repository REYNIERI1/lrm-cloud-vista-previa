'use strict';
/* Revisión de seguridad: todo ocurre en el navegador, no se envía nada. */
(() => {
  const hoja = document.getElementById('revisar'), sale = document.getElementById('resultado');
  if (!hoja || !sale) return;
  const casillas = [...hoja.querySelectorAll('input')];
  const nodo = (etiqueta, texto) => { const n = document.createElement(etiqueta); n.textContent = texto; return n; };
  hoja.addEventListener('submit', e => e.preventDefault());
  hoja.addEventListener('change', () => {
    const faltan = casillas.filter(c => !c.checked), van = casillas.length - faltan.length;
    if (!van) return sale.replaceChildren(nodo('h3', 'Marca lo que ya cumples'), nodo('p', 'Aquí verás por dónde empezar.'));
    const partes = [nodo('h3', `Cumples ${van} de ${casillas.length}`)];
    if (faltan.length) {
      const lista = document.createElement('ol');
      faltan.slice(0, 3).forEach(c => lista.append(nodo('li', c.dataset.accion)));
      partes.push(nodo('p', faltan.length > 3 ? 'Empieza por estas tres:' : 'Te falta esto:'), lista);
    } else partes.push(nodo('p', 'Tienes lo básico cubierto. El siguiente paso es una evaluación técnica: hay fallas que una lista no encuentra.'));
    sale.replaceChildren(...partes);
  });
})();
