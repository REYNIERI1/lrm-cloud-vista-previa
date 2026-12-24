/* Antes de pintar: respeta el modo que eligió la persona. El sitio nace en oscuro. */
document.documentElement.classList.add('js');
try { if (localStorage.getItem('lrm.tema') === 'claro') document.documentElement.dataset.tema = 'claro'; } catch { /* sin almacenamiento */ }
