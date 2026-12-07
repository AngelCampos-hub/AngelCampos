document.addEventListener("DOMContentLoaded", () => {
  // 1. MENÚ HAMBURGUESA ACCESIBLE
  const botonMenu = document.getElementById("boton-menu");
  const navegacion = document.getElementById("navegacion");
  const textoMenu = document.getElementById("texto-menu");

  if (botonMenu && navegacion) {
    botonMenu.addEventListener("click", () => {
      const abierto = navegacion.classList.toggle("abierta");
      botonMenu.setAttribute("aria-expanded", abierto);
      if (textoMenu) textoMenu.textContent = abierto ? "Cerrar" : "Menú";
    });
  }

  // 2. PACIENTES: SISTEMA DE AVISO DE FECHAS
  const formAviso = document.getElementById("form-aviso-paciente");
  const mensajeAviso = document.getElementById("mensaje-aviso");

  if (formAviso) {
    formAviso.addEventListener("submit", (e) => {
      e.preventDefault();
      const sede = document.getElementById("sede-paciente").value;
      const fecha = document.getElementById("fecha-aviso").value;
      const correo = document.getElementById("correo-aviso").value;

      mensajeAviso.hidden = false;
      mensajeAviso.textContent = `✓ Aviso programado: Te notificaremos a ${correo} sobre disponibilidad en sede ${sede} para el ${fecha}.`;
    });
  }

  // 3. ADMINISTRADORES: SISTEMA ACCESIBLE (A+ y Alto Contraste)
  const btnTextoGrande = document.getElementById("btn-texto-grande");
  const btnAltoContraste = document.getElementById("btn-alto-contraste");

  if (btnTextoGrande) {
    btnTextoGrande.addEventListener("click", () => {
      document.body.classList.toggle("texto-grande");
    });
  }
  if (btnAltoContraste) {
    btnAltoContraste.addEventListener("click", () => {
      document.body.classList.toggle("alto-contraste");
    });
  }

  // 4. ADMINISTRADORES: MODIFICAR FICHA DE PERSONA
  const formFichaAdmin = document.getElementById("form-ficha-admin");
  const estadoModificar = document.getElementById("estado-modificar");

  if (formFichaAdmin) {
    formFichaAdmin.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("adm-nombre").value;
      const apellido = document.getElementById("adm-apellido").value;
      estadoModificar.hidden = false;
      estadoModificar.textContent = `✓ Ficha clínica de ${nombre} ${apellido} actualizada correctamente.`;
    });
  }

  // 5. ADMINISTRADORES: HISTORIAL DE BÚSQUEDA
  const baseHistorial = [
    { nombre: "Carlos Alberto Mendoza", examen: "Toxicología completa", resultado: "Negativo / Normal", meds: "Paracetamol 500mg" },
    { nombre: "Lucía Fernández", examen: "Rayos X Tórax", resultado: "Sin observaciones", meds: "Ibuprofeno 400mg" },
    { nombre: "Jorge Luis Paredes", examen: "Odontología preventiva", resultado: "Profilaxis realizada", meds: "Enjuague bucal clínico" }
  ];

  const buscarPersona = document.getElementById("buscar-persona");
  if (buscarPersona) {
    buscarPersona.addEventListener("input", () => {
      const texto = buscarPersona.value.toLowerCase().trim();
      const encontrado = baseHistorial.find(p =>
        p.nombre.toLowerCase().includes(texto) || p.examen.toLowerCase().includes(texto)
      ) || baseHistorial[0];

      document.getElementById("hist-examen").textContent = encontrado.examen;
      document.getElementById("hist-resultado").textContent = encontrado.resultado;
      document.getElementById("hist-medicamentos").textContent = encontrado.meds;
    });
  }

  // 6. ADMINISTRADORES: GESTIÓN DE INVENTARIO
  let stock = 48;
  const stockActual = document.getElementById("stock-actual");
  document.getElementById("btn-restar-stock")?.addEventListener("click", () => {
    if (stock > 0) stock--;
    stockActual.textContent = stock;
  });
  document.getElementById("btn-sumar-stock")?.addEventListener("click", () => {
    stock++;
    stockActual.textContent = stock;
  });

  // 7. ADMINISTRADORES: TABS DE ESPECIALIDADES Y FILTRO DE SEDES
  const tabsEsp = document.querySelectorAll(".tab-esp");
  const espSeleccionada = document.getElementById("esp-seleccionada");

  tabsEsp.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabsEsp.forEach(t => t.classList.remove("activa"));
      tab.classList.add("activa");
      if (espSeleccionada) espSeleccionada.textContent = tab.dataset.esp;
    });
  });

  const filtroSede = document.getElementById("filtro-sede");
  const filasSedes = document.querySelectorAll("#cuerpo-tabla-sedes tr");
  if (filtroSede) {
    filtroSede.addEventListener("input", () => {
      const q = filtroSede.value.toLowerCase();
      filasSedes.forEach(fila => {
        fila.style.display = fila.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
  }

  document.querySelectorAll(".hora-btn").forEach(btn => {
    btn.addEventListener("click", () => btn.classList.toggle("reservado"));
  });

  // 8. DOCTORES: MENSAJERÍA DE CONSEJOS Y CONTADOR EN VIVO
  const botonesEstado = document.querySelectorAll(".estado-pill");
  const contadorRespondidos = document.getElementById("contador-respondidos");
  const contadorPendientes = document.getElementById("contador-pendientes");

  function actualizarContadoresDoctor() {
    const total = botonesEstado.length;
    const listos = document.querySelectorAll(".estado-pill.listo").length;
    const pendientes = total - listos;

    if (contadorRespondidos) contadorRespondidos.textContent = `${listos} Respondidos`;
    if (contadorPendientes) contadorPendientes.textContent = `${pendientes} Pendientes`;
  }

  botonesEstado.forEach((btn) => {
    btn.addEventListener("click", () => {
      const esPendiente = btn.classList.contains("pendiente");
      if (esPendiente) {
        btn.classList.remove("pendiente");
        btn.classList.add("listo");
        btn.textContent = "● RESPONDIDO";
      } else {
        btn.classList.remove("listo");
        btn.classList.add("pendiente");
        btn.textContent = "● NO";
      }
      actualizarContadoresDoctor();
    });
  });

  // 9. DOCTORES: CREAR CITA VIRTUAL
  const formCitaVirtual = document.getElementById("form-cita-virtual");
  const salaVirtualActiva = document.getElementById("sala-virtual-activa");

  if (formCitaVirtual) {
    formCitaVirtual.addEventListener("submit", (e) => {
      e.preventDefault();
      const paciente = document.getElementById("cita-paciente").value;
      const hora = document.getElementById("cita-hora").value;
      const fecha = document.getElementById("cita-fecha").value;

      salaVirtualActiva.hidden = false;
      salaVirtualActiva.textContent = `✓ Cita virtual creada para ${paciente} el ${fecha} a las ${hora}. Enlace de llamada listo.`;
      formCitaVirtual.reset();
    });
  }
});