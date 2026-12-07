// =========================================================
// 1. SELECCIÓN DE ELEMENTOS DEL DOM
// =========================================================
const enlacesMenu = document.querySelectorAll('.menu-enlace');
const pantallas = document.querySelectorAll('.pantalla');
const botonesInicio = document.querySelectorAll('[data-ir]');

// Elementos del menú móvil
const menuLateral = document.getElementById('menu-lateral');
const btnAbrirMenu = document.getElementById('btn-abrir-menu');
const btnMenuInterno = document.getElementById('btn-menu-interno');
const overlayMenu = document.getElementById('overlay-menu');

// Elementos del carrusel (Pantalla 2: Mis citas)
const tarjetasCita = document.querySelectorAll('.tarjeta-cita');
const btnAnterior = document.getElementById('btn-cita-anterior');
const btnSiguiente = document.getElementById('btn-cita-siguiente');

// Botones de filtro (Pantalla 3: Reservar cita)
const botonesPildora = document.querySelectorAll('.btn-pildora');

// Estado actual del carrusel (empieza en la primera tarjeta: índice 0)
let indiceActual = 0;

// =========================================================
// 2. FUNCIONES DE NAVEGACIÓN ENTRE PANTALLAS
// =========================================================
function mostrarPantalla(idPantalla) {
  // Oculta todas las pantallas y muestra solo la elegida
  pantallas.forEach((seccion) => {
    const esLaElegida = seccion.id === idPantalla;
    seccion.hidden = !esLaElegida;
    seccion.classList.toggle('pantalla-activa', esLaElegida);
  });

  // Actualiza la opción resaltada y aria-current="page" en el menú
  enlacesMenu.forEach((enlace) => {
    const corresponde = enlace.dataset.pantalla === idPantalla;
    enlace.classList.toggle('activo', corresponde);

    if (corresponde) {
      enlace.setAttribute('aria-current', 'page');
    } else {
      enlace.removeAttribute('aria-current');
    }
  });
}

// =========================================================
// 3. FUNCIONES DEL MENÚ MÓVIL
// =========================================================
function abrirMenuMovil() {
  menuLateral.classList.add('abierto');
  overlayMenu.hidden = false;
  btnAbrirMenu.setAttribute('aria-expanded', 'true');
}

function cerrarMenuMovil() {
  menuLateral.classList.remove('abierto');
  overlayMenu.hidden = true;
  btnAbrirMenu.setAttribute('aria-expanded', 'false');
}

// =========================================================
// 4. FUNCIONES DEL CARRUSEL DE CITAS
// =========================================================
function actualizarCarrusel() {
  tarjetasCita.forEach((tarjeta, indice) => {
    const esVisible = indice === indiceActual;
    tarjeta.hidden = !esVisible;
    tarjeta.classList.toggle('tarjeta-visible', esVisible);
  });

  // Desactiva "<" en la primera tarjeta y ">" en la última
  btnAnterior.disabled = indiceActual === 0;
  btnSiguiente.disabled = indiceActual === tarjetasCita.length - 1;
}

// =========================================================
// 5. EVENTOS (LISTENERS)
// =========================================================

// Clic en las opciones del menú lateral
enlacesMenu.forEach((enlace) => {
  enlace.addEventListener('click', (evento) => {
    evento.preventDefault(); // Evita salto brusco de ancla
    const destino = enlace.dataset.pantalla;
    mostrarPantalla(destino);
    cerrarMenuMovil(); // En móvil, cierra el menú tras elegir
  });
});

// Clic en los botones grandes de la pantalla Inicio
botonesInicio.forEach((boton) => {
  boton.addEventListener('click', () => {
    const destino = boton.dataset.ir;
    mostrarPantalla(destino);
  });
});

// Abrir y cerrar menú en móvil
btnAbrirMenu.addEventListener('click', abrirMenuMovil);
btnMenuInterno.addEventListener('click', cerrarMenuMovil);
overlayMenu.addEventListener('click', cerrarMenuMovil);

// Navegación del carrusel en Mis citas
btnAnterior.addEventListener('click', () => {
  if (indiceActual > 0) {
    indiceActual -= 1;
    actualizarCarrusel();
  }
});

btnSiguiente.addEventListener('click', () => {
  if (indiceActual < tarjetasCita.length - 1) {
    indiceActual += 1;
    actualizarCarrusel();
  }
});

// Selección excluyente en "Por especialidad" y "Por nombre"
botonesPildora.forEach((botonPresionado) => {
  botonPresionado.addEventListener('click', () => {
    botonesPildora.forEach((boton) => {
      const estaSeleccionado = boton === botonPresionado;
      boton.setAttribute('aria-pressed', String(estaSeleccionado));
    });
  });
});

// Inicializa el estado de botones del carrusel al cargar
actualizarCarrusel();