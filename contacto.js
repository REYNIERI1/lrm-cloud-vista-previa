'use strict';
/* Formulario de contacto. Con servidor (data-api) manda el mensaje; sin él, lo abre en WhatsApp o en el correo del visitante. */
(() => {
  const hoja = document.getElementById('mensaje');
  if (!hoja) return;
  const estado = hoja.querySelector('.aviso-envio'), boton = hoja.querySelector('button[type=submit]');
  const area = new URLSearchParams(location.search).get('area');
  if (area && [...hoja.area.options].some(o => o.value === area)) hoja.area.value = area;
  hoja.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(hoja));
    const {whatsapp, correo, api} = hoja.dataset;
    if (!api) {
      const texto = `Hola, soy ${d.nombre}${d.empresa ? ', de ' + d.empresa : ''}. Área: ${hoja.area.selectedOptions[0].text}. ${d.detalle}`;
      if (whatsapp) window.open('https://wa.me/' + whatsapp + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
      else if (correo) location.href = 'mailto:' + correo + '?subject=' + encodeURIComponent('Consulta a LRM Cloud') + '&body=' + encodeURIComponent(texto);
      return;
    }
    boton.disabled = true; estado.textContent = 'Enviando…';
    try {
      const r = await fetch('/api/contacto', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(d)});
      if (r.ok) { hoja.reset(); estado.textContent = 'Recibimos tu mensaje. Te responderemos al correo que nos diste.'; }
      else estado.textContent = r.status === 429 ? 'Hay demasiados envíos seguidos. Espera un minuto y vuelve a intentar.' : r.status === 400 ? 'Revisa los datos y vuelve a enviarlo.' : 'No se pudo enviar. Tu mensaje sigue aquí: inténtalo de nuevo.';
    } catch { estado.textContent = 'No hay conexión. Tu mensaje sigue aquí: inténtalo de nuevo.'; }
    window.turnstile?.reset(); boton.disabled = false; estado.scrollIntoView({block: 'nearest'});
  });
})();
