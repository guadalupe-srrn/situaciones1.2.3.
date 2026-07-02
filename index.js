// Estructura de los meses para el año 2026
const estructuraMeses = [
    { nombre: "Enero", dias: 31, inicio: 3 },
    { nombre: "Febrero", dias: 28, inicio: 6 },
    { nombre: "Marzo", dias: 31, inicio: 6 },
    { nombre: "Abril", dias: 30, inicio: 2 },
    { nombre: "Mayo", dias: 31, inicio: 4 },
    { nombre: "Junio", dias: 30, inicio: 0 },
    { nombre: "Julio", dias: 31, inicio: 2 }, // Mes del cuaderno
    { nombre: "Agosto", dias: 31, inicio: 5 },
    { nombre: "Septiembre", dias: 30, inicio: 1 },
    { nombre: "Octubre", dias: 31, inicio: 3 },
    { nombre: "Noviembre", dias: 30, inicio: 6 },
    { nombre: "Diciembre", dias: 31, inicio: 1 }
];

// NUEVA ESTRUCTURA: Base de datos con objetos para saber de quién es el evento
const baseDatosEventos = {
    // Datos fieles a tu dibujo de Julio
    "Julio-5": { encargado: "Bautista", tipo: "Cumple de 5 añitos 🎈", hora: "16:00 a 19:00 hs" },
    "Julio-7": { encargado: "Martina", tipo: "Cumple Infantil Temático 🦄", hora: "17:00 a 20:00 hs" },
    "Julio-20": { encargado: "Felipe", tipo: "Festa de Disfraces 🤠", hora: "15:00 a 18:00 hs" },
    "Julio-21": { encargado: "Sofía", tipo: "Cumple Pool Party/Juegos 💦", hora: "13:00 a 16:00 hs" },
    "Julio-27": { encargado: "Lucas", tipo: "Festa Gamer Kids 🎮", hora: "18:30 a 21:30 hs" },
    
    // Ejemplos extras en otros meses
    "Enero-10": { encargado: "Valentino", tipo: "Cumpleaños Feliz 🎉", hora: "16:00 hs" }
};

// Selectores del DOM
const contenedorAño = document.getElementById("pantalla-año");
const contenedorMes = document.getElementById("pantalla-mes");
const celdasDiasMes = document.getElementById("contenedor-dias-mes");
const subtituloApp = document.getElementById("dinamico-subtitulo");
const btnRegresar = document.getElementById("btn-regresar");
const panelEvento = document.getElementById("detalle-evento");

// Inicializador: Dibuja los 12 meses en la pantalla de inicio
function dibujarAlmanaqueAnual() {
    contenedorAño.innerHTML = "";
    panelEvento.innerHTML = '<p class="instruccion-evento">👉 Toca un fin de semana para ver el detalle del evento.</p>';
    
    estructuraMeses.forEach((mes, idx) => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-mes-almanaque");
        tarjeta.innerText = mes.nombre;
        tarjeta.addEventListener("click", () => desplegarMesEspecifico(idx));
        contenedorAño.appendChild(tarjeta);
    });
}

// Muestra el almanaque detallado del mes cliqueado
function desplegarMesEspecifico(indexDelMes) {
    const mesSeleccionado = estructuraMeses[indexDelMes];
    subtituloApp.innerText = `Distribución de: ${mesSeleccionado.nombre} 2026`;

    contenedorAño.classList.add("oculto");
    contenedorMes.classList.remove("oculto");
    btnRegresar.classList.remove("oculto");

    celdasDiasMes.innerHTML = "";

    // Rellenar espacios vacíos de la primera semana
    for (let i = 0; i < mesSeleccionado.inicio; i++) {
        const bloqueVacio = document.createElement("div");
        bloqueVacio.classList.add("celda-dia-numerica", "celda-vacia");
        celdasDiasMes.appendChild(bloqueVacio);
    }

    // Dibujar los días del mes
    for (let dia = 1; dia <= mesSeleccionado.dias; dia++) {
        const celdaDia = document.createElement("div");
        celdaDia.classList.add("celda-dia-numerica");
        celdaDia.innerText = dia;

        const diaSemanaCalculado = (mesSeleccionado.inicio + dia - 1) % 7;
        const esFinDeSemanaSalon = (diaSemanaCalculado === 4 || diaSemanaCalculado === 5 || diaSemanaCalculado === 6);

        if (esFinDeSemanaSalon) {
            const tokenFecha = `${mesSeleccionado.nombre}-${dia}`;
            celdaDia.style.cursor = "pointer";

            if (baseDatosEventos[tokenFecha]) {
                // Si el día está OCUPADO (Rojo)
                celdaDia.classList.add("rojo-no");
                // Al hacer clic, lee y muestra la información del evento guardado
                celdaDia.addEventListener("click", () => mostrarDetalleEnPantalla(tokenFecha, dia, mesSeleccionado.nombre, false));
            } else {
                // Si el día está DISPONIBLE (Verde)
                celdaDia.classList.add("verde-ok");
                // Al hacer clic, avisa que está libre y da la opción de registrar uno nuevo
                celdaDia.addEventListener("click", () => mostrarDetalleEnPantalla(tokenFecha, dia, mesSeleccionado.nombre, true));
            }
        } else {
            // Días de semana corrientes
            celdaDia.classList.add("dia-semana-neutro");
        }

        celdasDiasMes.appendChild(celdaDia);
    }
}

// Escribe la información del evento en el recuadro inferior de manera dinámica
function mostrarDetalleEnPantalla(tokenFecha, dia, nombreMes, esDisponible) {
    if (esDisponible) {
        // Render para días Verdes
        panelEvento.style.borderLeftColor = "#2ed573";
        panelEvento.innerHTML = `
            <div class="evento-titulo-status" style="color: #1b743b;">🟢 ¡Día Libre!</div>
            <div class="evento-detalles">El día <strong>${dia} de ${nombreMes}</strong> está libre. <span style="color: #54a0ff; cursor:pointer; font-weight:bold;" onclick="crearNuevoEventoSimulado('${tokenFecha}', ${dia}, '${nombreMes}')">[Agendar Evento]</span></div>
        `;
    } else {
        // Render para días Rojos (Muestra de quién es y qué evento hay)
        const evento = baseDatosEventos[tokenFecha];
        panelEvento.style.borderLeftColor = "#ff4757";
        panelEvento.innerHTML = `
            <div class="evento-titulo-status" style="color: #b71c1c;">🔴 No Disponible</div>
            <div class="evento-detalles">
                <strong>Reservado por:</strong> ${evento.encargado}<br>
                <strong>Evento:</strong> ${evento.tipo}<br>
                <strong>Horario:</strong> ${evento.hora}
            </div>
        `;
    }
}

// Función interactiva para registrar un cumpleaños en el momento
function crearNuevoEventoSimulado(tokenFecha, dia, nombreMes) {
    const nombre = prompt("¿A nombre de quién es la reserva?");
    if (nombre) {
        const tipoEvento = prompt("¿Qué tipo de evento es? (Ej: Cumple de 7 años, Baby Shower):", "Cumple Infantil 🎂");
        const horario = prompt("Ingresa el horario (Ej: 16:00 a 19:00 hs):", "17:00 a 20:00 hs");
        
        // Guardamos el objeto en la base de datos
        baseDatosEventos[tokenFecha] = {
            encargado: nombre,
            tipo: tipoEvento,
            hora: horario
        };

        // Buscamos el índice del mes para refrescar la pantalla inmediatamente
        const idx = estructuraMeses.findIndex(m => m.nombre === nombreMes);
        desplegarMesEspecifico(idx);
        // Mostramos el detalle recién cargado
        mostrarDetalleEnPantalla(tokenFecha, dia, nombreMes, false);
    }
}

// Botón para volver atrás
btnRegresar.addEventListener("click", () => {
    contenedorAño.classList.remove("oculto");
    contenedorMes.classList.add("oculto");
    btnRegresar.classList.add("oculto");
    subtituloApp.innerText = "Almanaque de Disponibilidad 2026";
    dibujarAlmanaqueAnual();
});

document.addEventListener("DOMContentLoaded", dibujarAlmanaqueAnual);