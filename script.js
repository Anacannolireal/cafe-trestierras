const boton = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu-principal');

if (boton && menu) {
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.textContent = abierto ? '✕' : '☰';
    boton.setAttribute('aria-expanded', abierto);
  });

  menu.querySelectorAll('a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      menu.classList.remove('abierto');
      boton.textContent = '☰';
      boton.setAttribute('aria-expanded', 'false');
    });
  });
}