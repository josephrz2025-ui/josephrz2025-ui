// =========================================================
// Portafolio de Jose Rodríguez
// 1) Modo claro / oscuro   2) Menú en celular
// 3) Marca la sección activa en el menú   4) Año del pie
// =========================================================

const raiz = document.documentElement;
const botonTema = document.getElementById('boton-tema');
const botonMenu = document.getElementById('boton-menu');
const menu = document.getElementById('menu');

// ---------- 1) Modo claro / oscuro ----------
function actualizarBotonTema() {
  const oscuro = raiz.getAttribute('data-tema') === 'oscuro';
  botonTema.setAttribute('aria-label', oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
}

botonTema.addEventListener('click', () => {
  const nuevo = raiz.getAttribute('data-tema') === 'oscuro' ? 'claro' : 'oscuro';
  raiz.setAttribute('data-tema', nuevo);
  try { localStorage.setItem('tema', nuevo); } catch (e) {} // recuerda la elección
  actualizarBotonTema();
});

actualizarBotonTema();

// ---------- 2) Menú en celular ----------
function cerrarMenu() {
  menu.classList.remove('abierto');
  botonMenu.setAttribute('aria-expanded', 'false');
  botonMenu.setAttribute('aria-label', 'Abrir menú');
}

botonMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});

// Cierra el menú al tocar un enlace
menu.querySelectorAll('a').forEach((enlace) => {
  enlace.addEventListener('click', cerrarMenu);
});

// Cierra el menú con la tecla Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') cerrarMenu();
});

// ---------- 3) Sección activa en el menú ----------
const enlacesMenu = menu.querySelectorAll('a');
const secciones = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        enlacesMenu.forEach((a) => {
          a.classList.toggle('activo', a.getAttribute('href') === '#' + entrada.target.id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  secciones.forEach((s) => observador.observe(s));
}

// ---------- 4) Año actual en el pie ----------
document.getElementById('anio').textContent = new Date().getFullYear();
