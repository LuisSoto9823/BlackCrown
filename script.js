
// MENU PARA CELULARES

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

function cerrarMenu() {

    menu.classList.remove("activo");

    menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", function () {

    const abierto = menu.classList.toggle("activo");

    menuToggle.setAttribute("aria-expanded", abierto);

});

document.querySelectorAll(".menu a").forEach(function (enlace) {

    enlace.addEventListener("click", cerrarMenu);

});


// AÑO AUTOMATICO

document.getElementById("year").textContent =
    new Date().getFullYear();


// RESERVACIONES

const modal = document.getElementById("modalReserva");

const cerrarModal = document.getElementById("cerrarModal");

const formulario = document.getElementById("formularioReserva");

const servicio = document.getElementById("servicio");

const fecha = document.getElementById("fecha");

const hora = document.getElementById("hora");

const precioTotal = document.getElementById("precioTotal");

const mensaje = document.getElementById("mensajeReserva");


// PRECIOS

const precios = {

    clasico: 25,

    degradado: 30,

    barba: 15

};


// FECHA ACTUAL

function obtenerFechaLocal() {

    const hoy = new Date();

    const year = hoy.getFullYear();

    const month = String(
        hoy.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        hoy.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

fecha.min = obtenerFechaLocal();


// CALCULAR PRECIO

function actualizarPrecio() {

    const seleccionado = servicio.value;

    const precio = precios[seleccionado] || 0;

    precioTotal.textContent = "$" + precio;

}

servicio.addEventListener("change", actualizarPrecio);


// ABRIR FORMULARIO

const botonesReserva =
    document.querySelectorAll(".abrir-reserva");

botonesReserva.forEach(function (boton) {

    boton.addEventListener("click", function () {

        formulario.reset();

        mensaje.textContent = "";

        fecha.min = obtenerFechaLocal();

        if (boton.dataset.servicio) {

            servicio.value = boton.dataset.servicio;

        }

        actualizarPrecio();

        modal.showModal();

    });

});


// CERRAR FORMULARIO

cerrarModal.addEventListener("click", function () {

    modal.close();

});

modal.addEventListener("click", function (evento) {

    const limites = modal.getBoundingClientRect();

    const fuera =
        evento.clientX < limites.left ||
        evento.clientX > limites.right ||
        evento.clientY < limites.top ||
        evento.clientY > limites.bottom;

    if (evento.target === modal && fuera) {

        modal.close();

    }

});


// VALIDAR RESERVA

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nombre = document
        .getElementById("nombre")
        .value.trim();

    const telefono = document
        .getElementById("telefono")
        .value.trim();

    const servicioElegido = servicio.value;

    const fechaElegida = fecha.value;

    const horaElegida = hora.value;

    const precio = precios[servicioElegido];

    mensaje.style.color = "#ff9999";

    if (!nombre || !telefono || !precio) {

        mensaje.textContent =
            "Por favor, completa todos los campos.";

        return;

    }

    const cita = new Date(
        fechaElegida + "T" + horaElegida
    );

    if (isNaN(cita.getTime()) || cita <= new Date()) {

        mensaje.textContent =
            "Selecciona una fecha y hora futuras.";

        return;

    }

    if (cita.getDay() === 0) {

        mensaje.textContent =
            "Los domingos permanecemos cerrados.";

        return;

    }

    if (telefono.replace(/\D/g, "").length < 10) {

        mensaje.textContent =
            "Introduce un número de teléfono válido.";

        return;

    }

    mensaje.style.color = "#8de0ab";

    mensaje.textContent =
        "Gracias, " + nombre +
        ". Tu formulario es válido. Total: $" +
        precio +
        ". Esta es una demostración; la cita no ha sido enviada.";

});
