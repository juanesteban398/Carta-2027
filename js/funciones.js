const contenedorEstrellas =
    document.getElementById("estrellas");

const cantidadEstrellas = 120;

for (let i = 0; i < cantidadEstrellas; i++) {

    const estrella = document.createElement("div");

    estrella.classList.add("estrella");

    estrella.style.left = Math.random() * 100 + "%";
    estrella.style.top = Math.random() * 100 + "%";

    const tamano = Math.random() * 3 + 1;

    estrella.style.width = tamano + "px";
    estrella.style.height = tamano + "px";

    estrella.style.animationDuration =
        (Math.random() * 3 + 1) + "s";

    estrella.style.animationDelay =
        Math.random() * 3 + "s";

    contenedorEstrellas.appendChild(estrella);
}
// ANIMACIÓN PARA ABRIR LA CARTA

const botonAbrir = document.getElementById("abrirCarta");
const sobre = document.querySelector(".sobre");
const bienvenida = document.querySelector(".bienvenida");
const carta2026 = document.getElementById("carta2026");

botonAbrir.addEventListener("click", function () {

    botonAbrir.disabled = true;

    sobre.classList.add("abierta");

    setTimeout(function () {
        bienvenida.classList.add("saliendo");
    }, 900);

    setTimeout(function () {

        bienvenida.style.display = "none";

        carta2026.hidden = false;

        carta2026.style.display = "flex";

        carta2026.style.opacity = "1";

    }, 2000);

});
// NAVEGACIÓN ENTRE 2026 Y 2027

const botonIr2027 = document.getElementById("ir2027");
const botonVolver2026 = document.getElementById("volver2026");

const seccion2027 = document.getElementById("carta2027");

const bloqueo2027 = document.getElementById("bloqueo2027");
const contenido2027 = document.getElementById("contenido2027");

// Fecha de desbloqueo: Colombia, 1 de enero de 2027, 00:00
const fechaDesbloqueo = new Date("2027-01-01T00:00:00-05:00");

let temporizador2027 = null;

// Abrir la pantalla de 2027

botonIr2027.addEventListener("click", function () {

    carta2026.hidden = true;
    seccion2027.hidden = false;

    actualizarContador();

    if (temporizador2027 === null) {
        temporizador2027 = setInterval(actualizarContador, 1000);
    }

});

// Volver a 2026

botonVolver2026.addEventListener("click", function () {

    seccion2027.hidden = true;
    carta2026.hidden = false;

});

// Actualizar la cuenta regresiva

function actualizarContador() {

    const ahora = Date.now();
    const diferencia = fechaDesbloqueo.getTime() - ahora;

    // Si llegó la fecha, desbloquear la carta

    if (diferencia <= 0) {

        bloqueo2027.hidden = true;
        contenido2027.hidden = false;

        if (temporizador2027 !== null) {
            clearInterval(temporizador2027);
            temporizador2027 = null;
        }

        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const horas = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );

    document.getElementById("dias").textContent =
        String(dias).padStart(2, "0");

    document.getElementById("horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").textContent =
        String(segundos).padStart(2, "0");

}
const musica = document.getElementById("musicaFondo");
const botonMusica = document.getElementById("botonMusica");

musica.volume = 0.35;

botonMusica.addEventListener("click", async function () {

    if (musica.paused) {
        try {
            await musica.play();
            botonMusica.textContent = "♫ Pausar música";
        } catch (error) {
            console.error("No se pudo reproducir el audio:", error);
            botonMusica.textContent = "Error al reproducir";
        }
    } else {
        musica.pause();
        botonMusica.textContent = "♫ Activar música";
    }

});
// EFECTO DE ESTRELLAS FUGACES

function crearEstrellaFugaz() {

    const estrella = document.createElement("div");

    estrella.classList.add("estrella-fugaz");

    estrella.style.left = Math.random() * 100 + "vw";
    estrella.style.top = Math.random() * 50 + "vh";

    document.body.appendChild(estrella);

    setTimeout(() => {
        estrella.remove();
    }, 2500);

}

// Crear una estrella cada 4 segundos

setInterval(crearEstrellaFugaz, 4000);