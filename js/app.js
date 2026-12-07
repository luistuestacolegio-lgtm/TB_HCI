// =========================================================
// 1. DATOS REALISTAS DE LA PLATAFORMA (MÉDICOS, CITAS, PERFILES)
// =========================================================
const medicosDisponibles = [
  {
    id: 1,
    nombre: 'Dra. Sofía Paredes',
    especialidad: 'Cardiología',
    sede: 'Sede San Miguel',
    horarios: ['LUN 09:00 a 09:30', 'MIE 11:00 a 11:30', 'VIE 16:00 a 16:30']
  },
  {
    id: 2,
    nombre: 'Dr. Martín Quispe',
    especialidad: 'Cardiología',
    sede: 'Sede Miraflores',
    horarios: ['MAR 10:00 a 10:30', 'JUE 15:00 a 15:30']
  },
  {
    id: 3,
    nombre: 'Dra. Lucía Herrera',
    especialidad: 'Medicina General',
    sede: 'Sede San Miguel',
    horarios: ['LUN 08:30 a 09:00', 'MAR 14:00 a 14:30', 'VIE 09:30 a 10:00']
  },
  {
    id: 4,
    nombre: 'Dr. Diego Salazar',
    especialidad: 'Pediatría',
    sede: 'Sede Jesús María',
    horarios: ['MIE 09:00 a 09:30', 'JUE 11:30 a 12:00', 'SÁB 10:00 a 10:30']
  },
  {
    id: 5,
    nombre: 'Dra. Andrea Villanueva',
    especialidad: 'Dermatología',
    sede: 'Sede San Isidro',
    horarios: ['LUN 16:00 a 16:30', 'JUE 09:30 a 10:00']
  }
];

// Citas iniciales separadas por rol
const citasPorRol = {
  paciente: [
    {
      horario: 'VIE 10:00 a 10:30',
      principal: 'Médico: Dra. Sofía Paredes',
      extra: 'Especialidad: Cardiología — Sede San Miguel'
    },
    {
      horario: 'LUN 14:00 a 14:30',
      principal: 'Médico: Dra. Lucía Herrera',
      extra: 'Especialidad: Medicina General — Sede San Miguel'
    }
  ],
  medico: [
    {
      horario: 'VIE 10:00 a 10:30',
      principal: 'Paciente: Paolo Guerrero',
      extra: 'Motivo: Control preventivo anual'
    },
    {
      horario: 'VIE 11:00 a 11:30',
      principal: 'Paciente: María Fernanda López',
      extra: 'Motivo: Revisión de resultados de laboratorio'
    },
    {
      horario: 'SÁB 09:00 a 09:30',
      principal: 'Paciente: Carlos Mendoza',
      extra: 'Motivo: Consulta de seguimiento'
    }
  ]
};

const perfilesPorRol = {
  paciente: {
    titulo: 'Datos del paciente',
    datos: [
      ['Nombre completo', 'Valeria Torres Ramos'],
      ['Documento (DNI)', '74829103'],
      ['Correo electrónico', 'valeria.torres@correo.pe'],
      ['Teléfono', '987 654 321'],
      ['Plan activo', 'Conecta Salud Integral']
    ]
  },
  medico: {
    titulo: 'Datos del profesional de salud',
    datos: [
      ['Nombre completo', 'Dra. Sofía Paredes'],
      ['Colegiatura (CMP)', '064821'],
      ['Especialidad', 'Cardiología'],
      ['Sede principal', 'Sede San Miguel'],
      ['Horario habitual', 'Lunes a sábado, 08:00 a 17:00']
    ]
  }
};

// =========================================================
// 2. ESTADO DE LA APLICACIÓN
// =========================================================
let rolActual = null; // 'paciente' o 'medico'
let indiceActual = 0;
let medicoSeleccionado = null;
let horarioSeleccionado = null;

// =========================================================
// 3. SELECCIÓN DE ELEMENTOS DEL DOM
// =========================================================
const pantallaRol = document.getElementById('pantalla-rol');
const appContenedor = document.getElementById('app-contenedor');
const botonesElegirRol = document.querySelectorAll('[data-elegir-rol]');
const indicadorRol = document.getElementById('indicador-rol');
const btnCambiarRol = document.getElementById('btn-cambiar-rol');

const enlacesMenu = document.querySelectorAll('.menu-enlace');
const pantallas = document.querySelectorAll('.pantalla');
const botonesInicio = document.querySelectorAll('[data-ir]');

const menuLateral = document.getElementById('menu-lateral');
const btnAbrirMenu = document.getElementById('btn-abrir-menu');
const btnMenuInterno = document.getElementById('btn-menu-interno');
const overlayMenu = document.getElementById('overlay-menu');

const subtituloMisCitas = document.getElementById('subtitulo-mis-citas');
const carruselTarjetas = document.getElementById('carrusel-tarjetas');
const btnAnterior = document.getElementById('btn-cita-anterior');
const btnSiguiente = document.getElementById('btn-cita-siguiente');
const contadorCitas = document.getElementById('contador-citas');

const btnPorEspecialidad = document.getElementById('btn-por-especialidad');
const btnPorNombre = document.getElementById('btn-por-nombre');
const panelEspecialidad = document.getElementById('panel-especialidad');
const panelNombre = document.getElementById('panel-nombre');
const listaEspecialidades = document.getElementById('lista-especialidades');
const pasoMedicosEsp = document.getElementById('paso-medicos-esp');
const listaMedicosEsp = document.getElementById('lista-medicos-esp');
const inputBuscarMedico = document.getElementById('input-buscar-medico');
const resultadosNombre = document.getElementById('resultados-nombre');
const pasoHorarios = document.getElementById('paso-horarios');
const tituloHorarios = document.getElementById('titulo-horarios');
const listaHorarios = document.getElementById('lista-horarios');
const btnConfirmarCita = document.getElementById('btn-confirmar-cita');
const mensajeConfirmacion = document.getElementById('mensaje-confirmacion');

const contenidoPerfil = document.getElementById('contenido-perfil');

// =========================================================
// 4. NAVEGACIÓN Y MENÚ HAMBURGUESA (MÓVIL Y ESCRITORIO)
// =========================================================
function mostrarPantalla(idPantalla) {
  pantallas.forEach((seccion) => {
    const esLaElegida = seccion.id === idPantalla;
    seccion.hidden = !esLaElegida;
    seccion.classList.toggle('pantalla-activa', esLaElegida);
  });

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

function esPantallaMovil() {
  return window.innerWidth < 768;
}

function alternarMenu() {
  if (esPantallaMovil()) {
    const estaAbierto = menuLateral.classList.toggle('abierto');
    overlayMenu.hidden = !estaAbierto;
    btnAbrirMenu.setAttribute('aria-expanded', String(estaAbierto));
  } else {
    const estaColapsado = menuLateral.classList.toggle('colapsado');
    btnAbrirMenu.setAttribute('aria-expanded', String(!estaColapsado));
  }
}

function cerrarMenuMovil() {
  menuLateral.classList.remove('abierto');
  overlayMenu.hidden = true;
  if (esPantallaMovil()) {
    btnAbrirMenu.setAttribute('aria-expanded', 'false');
  }
}

// =========================================================
// 5. SELECCIÓN DE ROL (PACIENTE / MÉDICO)
// =========================================================
function iniciarConRol(rol) {
  rolActual = rol;
  indiceActual = 0;

  indicadorRol.textContent =
    rol === 'paciente' ? 'Vista actual: Paciente' : 'Vista actual: Médico';
  subtituloMisCitas.textContent =
    rol === 'paciente' ? 'Próximas citas con tus médicos' : 'Próximas citas con tus pacientes';

  pantallaRol.hidden = true;
  appContenedor.hidden = false;

  renderizarCitas();
  renderizarPerfil();
  reiniciarReserva();
  mostrarPantalla('inicio');
}

function renderizarPerfil() {
  const perfil = perfilesPorRol[rolActual];
  const itemsHTML = perfil.datos
    .map(([etiqueta, valor]) => `<li><strong>${etiqueta}:</strong> ${valor}</li>`)
    .join('');

  contenidoPerfil.innerHTML = `
    <h2 class="titulo-paso">${perfil.titulo}</h2>
    <ul class="lista-datos">${itemsHTML}</ul>
  `;
}

// =========================================================
// 6. CARRUSEL DE MIS CITAS
// =========================================================
function renderizarCitas() {
  const lista = citasPorRol[rolActual];
  carruselTarjetas.innerHTML = '';

  lista.forEach((cita, indice) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta-cita';
    tarjeta.hidden = indice !== indiceActual;
    tarjeta.innerHTML = `
      <p class="cita-horario">${cita.horario}</p>
      <p class="cita-detalle">${cita.principal}</p>
      <p class="cita-subdetalle">${cita.extra}</p>
    `;
    carruselTarjetas.appendChild(tarjeta);
  });

  btnAnterior.disabled = indiceActual === 0;
  btnSiguiente.disabled = indiceActual >= lista.length - 1;
  contadorCitas.textContent = `Cita ${indiceActual + 1} de ${lista.length}`;
}

// =========================================================
// 7. FLUJO REAL DE RESERVA ("ELIGE TU MÉDICO:")
// =========================================================
function reiniciarReserva() {
  medicoSeleccionado = null;
  horarioSeleccionado = null;
  btnPorEspecialidad.setAttribute('aria-pressed', 'false');
  btnPorNombre.setAttribute('aria-pressed', 'false');
  panelEspecialidad.hidden = true;
  panelNombre.hidden = true;
  pasoMedicosEsp.hidden = true;
  pasoHorarios.hidden = true;
  mensajeConfirmacion.hidden = true;
  btnConfirmarCita.disabled = true;
  inputBuscarMedico.value = '';
  resultadosNombre.innerHTML = '';
}

function cargarEspecialidades() {
  const especialidadesUnicas = [...new Set(medicosDisponibles.map((m) => m.especialidad))];
  listaEspecialidades.innerHTML = '';

  especialidadesUnicas.forEach((esp) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-claro btn-opcion';
    btn.textContent = esp;

    btn.addEventListener('click', () => {
      listaEspecialidades.querySelectorAll('button').forEach((b) => b.classList.remove('seleccionado'));
      btn.classList.add('seleccionado');
      mostrarMedicosPorEspecialidad(esp);
    });

    listaEspecialidades.appendChild(btn);
  });
}

function mostrarMedicosPorEspecialidad(especialidad) {
  const medicos = medicosDisponibles.filter((m) => m.especialidad === especialidad);
  listaMedicosEsp.innerHTML = '';
  pasoHorarios.hidden = true;
  mensajeConfirmacion.hidden = true;

  medicos.forEach((medico) => {
    const btn = crearBotonMedico(medico, listaMedicosEsp);
    listaMedicosEsp.appendChild(btn);
  });

  pasoMedicosEsp.hidden = false;
}

function buscarMedicosPorNombre(texto) {
  const consulta = texto.trim().toLowerCase();
  resultadosNombre.innerHTML = '';
  pasoHorarios.hidden = true;
  mensajeConfirmacion.hidden = true;

  if (consulta === '') {
    return;
  }

  const coincidencias = medicosDisponibles.filter((m) =>
    m.nombre.toLowerCase().includes(consulta)
  );

  if (coincidencias.length === 0) {
    resultadosNombre.innerHTML = '<p>No se encontraron médicos con ese nombre.</p>';
    return;
  }

  coincidencias.forEach((medico) => {
    const btn = crearBotonMedico(medico, resultadosNombre);
    resultadosNombre.appendChild(btn);
  });
}

function crearBotonMedico(medico, contenedorPadre) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-claro btn-opcion';
  btn.innerHTML = `
    ${medico.nombre}
    <span class="texto-secundario">${medico.especialidad} — ${medico.sede}</span>
  `;

  btn.addEventListener('click', () => {
    contenedorPadre.querySelectorAll('button').forEach((b) => b.classList.remove('seleccionado'));
    btn.classList.add('seleccionado');
    seleccionarMedico(medico);
  });

  return btn;
}

function seleccionarMedico(medico) {
  medicoSeleccionado = medico;
  horarioSeleccionado = null;
  btnConfirmarCita.disabled = true;
  mensajeConfirmacion.hidden = true;

  tituloHorarios.textContent = `Elige un horario con ${medico.nombre}:`;
  listaHorarios.innerHTML = '';

  medico.horarios.forEach((horario) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-claro';
    btn.textContent = horario;

    btn.addEventListener('click', () => {
      listaHorarios.querySelectorAll('button').forEach((b) => b.classList.remove('seleccionado'));
      btn.classList.add('seleccionado');
      horarioSeleccionado = horario;
      btnConfirmarCita.disabled = false;
    });

    listaHorarios.appendChild(btn);
  });

  pasoHorarios.hidden = false;
}

function confirmarCita() {
  if (!medicoSeleccionado || !horarioSeleccionado) return;

  const nuevaCita = {
    horario: horarioSeleccionado,
    principal:
      rolActual === 'paciente'
        ? `Médico: ${medicoSeleccionado.nombre}`
        : `Paciente: Cita agendada (${medicoSeleccionado.nombre})`,
    extra: `Especialidad: ${medicoSeleccionado.especialidad} — ${medicoSeleccionado.sede}`
  };

  citasPorRol[rolActual].push(nuevaCita);
  indiceActual = citasPorRol[rolActual].length - 1;
  renderizarCitas();

  mensajeConfirmacion.innerHTML = `
    <p><strong>¡Cita confirmada!</strong></p>
    <p>${nuevaCita.horario} — ${medicoSeleccionado.nombre} (${medicoSeleccionado.especialidad})</p>
    <button type="button" id="btn-ir-mis-citas" class="btn-claro">Ver en Mis citas</button>
  `;
  mensajeConfirmacion.hidden = false;
  pasoHorarios.hidden = true;

  document.getElementById('btn-ir-mis-citas').addEventListener('click', () => {
    mostrarPantalla('mis-citas');
  });
}

// =========================================================
// 8. EVENTOS (LISTENERS)
// =========================================================

// Pantalla previa: elegir Visualización paciente o Visualización médico
botonesElegirRol.forEach((boton) => {
  boton.addEventListener('click', () => {
    iniciarConRol(boton.dataset.elegirRol);
  });
});

// Botón "Cambiar vista" en la barra superior
btnCambiarRol.addEventListener('click', () => {
  cerrarMenuMovil();
  appContenedor.hidden = true;
  pantallaRol.hidden = false;
});

// Menú lateral
enlacesMenu.forEach((enlace) => {
  enlace.addEventListener('click', (evento) => {
    evento.preventDefault();
    mostrarPantalla(enlace.dataset.pantalla);
    cerrarMenuMovil();
  });
});

// Botones de Inicio
botonesInicio.forEach((boton) => {
  boton.addEventListener('click', () => {
    mostrarPantalla(boton.dataset.ir);
  });
});

// Menú hamburguesa (funciona en celular, tablet y escritorio)
btnAbrirMenu.addEventListener('click', alternarMenu);
btnMenuInterno.addEventListener('click', alternarMenu);
overlayMenu.addEventListener('click', cerrarMenuMovil);

// Carrusel de Mis citas
btnAnterior.addEventListener('click', () => {
  if (indiceActual > 0) {
    indiceActual -= 1;
    renderizarCitas();
  }
});

btnSiguiente.addEventListener('click', () => {
  if (indiceActual < citasPorRol[rolActual].length - 1) {
    indiceActual += 1;
    renderizarCitas();
  }
});

// Botones "Por especialidad" y "Por nombre"
btnPorEspecialidad.addEventListener('click', () => {
  btnPorEspecialidad.setAttribute('aria-pressed', 'true');
  btnPorNombre.setAttribute('aria-pressed', 'false');
  panelEspecialidad.hidden = false;
  panelNombre.hidden = true;
  pasoMedicosEsp.hidden = true;
  pasoHorarios.hidden = true;
  mensajeConfirmacion.hidden = true;
  cargarEspecialidades();
});

btnPorNombre.addEventListener('click', () => {
  btnPorNombre.setAttribute('aria-pressed', 'true');
  btnPorEspecialidad.setAttribute('aria-pressed', 'false');
  panelNombre.hidden = false;
  panelEspecialidad.hidden = true;
  pasoHorarios.hidden = true;
  mensajeConfirmacion.hidden = true;
  inputBuscarMedico.value = '';
  resultadosNombre.innerHTML = '';
  inputBuscarMedico.focus();
});

// Filtrado en vivo cuando el usuario escribe el nombre del médico
inputBuscarMedico.addEventListener('input', (evento) => {
  buscarMedicosPorNombre(evento.target.value);
});

// Confirmar reserva
btnConfirmarCita.addEventListener('click', confirmarCita);