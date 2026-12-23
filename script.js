
// =====================================
// ELEMENTOS DE LA INVITACIÓN
// =====================================

const bienvenida = document.getElementById("bienvenida");
const invitacion = document.getElementById("invitacion");
const sobre = document.getElementById("abrir-invitacion");

const musica = document.getElementById("musica-fondo");
const controlMusica = document.getElementById("control-musica");

const reducirMovimiento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (musica) {
    musica.volume = 0.35;
}

// =====================================
// ABRIR EL SOBRE
// =====================================

if (sobre) {

    sobre.addEventListener("click", () => {

        sobre.disabled = true;
        sobre.classList.add("abriendo");

        const posicion = sobre.getBoundingClientRect();

        lanzarConfeti(
            posicion.left + posicion.width / 2,
            posicion.top + posicion.height / 2,
            25,
            true
        );

        // Iniciar música mediante la interacción del usuario

        if (musica) {

            musica.play().catch(error => {

                console.error("Error de música:", error);

                if (controlMusica) {
                    controlMusica.textContent = "▶";

                    controlMusica.setAttribute(
                        "aria-label",
                        "Reproducir música"
                    );
                }

            });

        }

        setTimeout(() => {

            bienvenida.hidden = true;
            invitacion.hidden = false;

            if (controlMusica && musica) {
                controlMusica.hidden = false;
            }

            window.scrollTo({
                top: 0,
                behavior: "instant"
            });

            lanzarConfeti(
                window.innerWidth / 2,
                window.innerHeight / 2,
                35,
                true
            );

            // Comenzar a vigilar la consola
            // solamente después de abrir la invitación

            requestAnimationFrame(comprobarLogros);

        }, reducirMovimiento ? 0 : 800);

    });

}

// =====================================
// CONTROL DE MÚSICA
// =====================================

if (musica && controlMusica) {

    controlMusica.addEventListener("click", async () => {

        if (musica.paused) {

            try {
                await musica.play();
            } catch (error) {
                console.error("Error de música:", error);
            }

        } else {

            musica.pause();

        }

    });

    musica.addEventListener("play", () => {

        controlMusica.textContent = "♫";

        controlMusica.setAttribute(
            "aria-label",
            "Pausar música"
        );

    });

    musica.addEventListener("pause", () => {

        controlMusica.textContent = "▶";

        controlMusica.setAttribute(
            "aria-label",
            "Reproducir música"
        );

    });

}

// =====================================
// CONFETI VIRTUAL
// =====================================

function lanzarConfeti(x, y, cantidad = 25, corazones = false) {

    if (reducirMovimiento) return;

    const figuras = corazones
        ? ["♡", "♥", "💜"]
        : ["✦", "✧", "♡", "🎓", "♥"];

    const colores = [
        "#d9b8ff",
        "#9464cc",
        "#ffffff",
        "#e4a9f5"
    ];

    const total = window.innerWidth <= 480
        ? Math.min(cantidad, 25)
        : cantidad;

    const distancia = Math.min(
        window.innerWidth * 0.45,
        160
    );

    for (let i = 0; i < total; i++) {

        const particula = document.createElement("span");

        particula.className = "particula";

        particula.setAttribute(
            "aria-hidden",
            "true"
        );

        particula.textContent =
            figuras[Math.floor(Math.random() * figuras.length)];

        particula.style.color =
            colores[Math.floor(Math.random() * colores.length)];

        particula.style.left = x + "px";
        particula.style.top = y + "px";

        particula.style.fontSize =
            (12 + Math.random() * 16) + "px";

        particula.style.setProperty(
            "--x",
            (Math.random() * distancia * 2 - distancia) + "px"
        );

        particula.style.setProperty(
            "--y",
            (Math.random() * 380 - 250) + "px"
        );

        particula.style.setProperty(
            "--rotacion",
            (Math.random() * 360) + "deg"
        );

        document.body.appendChild(particula);

        setTimeout(() => {
            particula.remove();
        }, 1800);

    }

}

// =====================================
// CORAZONES AL TOCAR BTS
// =====================================

const logoBTS = document.querySelector(".logo-bts");

if (logoBTS) {

    logoBTS.setAttribute("role", "button");
    logoBTS.setAttribute("tabindex", "0");

    logoBTS.setAttribute(
        "aria-label",
        "BTS: lanzar corazones"
    );

    function lanzarCorazones() {

        const posicion = logoBTS.getBoundingClientRect();

        lanzarConfeti(
            posicion.left + posicion.width / 2,
            posicion.top + posicion.height / 2,
            18,
            true
        );

    }

    logoBTS.addEventListener(
        "click",
        lanzarCorazones
    );

    logoBTS.addEventListener("keydown", evento => {

        if (evento.key === "Enter" || evento.key === " ") {

            evento.preventDefault();
            lanzarCorazones();

        }

    });

}

// =====================================
// CONSOLA PYTHON - LOGRO DESBLOQUEADO
// =====================================

const consolaPython = document.querySelector(".consola-python");

const frasesLogros = document.querySelectorAll(
    ".lista-logros p"
);

const avanceLogro = document.getElementById("avance-logro");

const porcentajeLogro = document.getElementById(
    "porcentaje-logro"
);

const estadoLogro = document.getElementById("estado-logro");

const misionCumplida = document.getElementById(
    "mision-cumplida"
);

const fotoRecibida = document.querySelector(".foto-recibida");

let logroIniciado = false;
let esperaLogros = null;
let comprobacionPendiente = false;

// Verificar que la consola realmente esté visible

function consolaVisible() {

    if (
        !consolaPython ||
        !invitacion ||
        invitacion.hidden ||
        document.hidden
    ) {
        return false;
    }

    const posicion = consolaPython.getBoundingClientRect();

    const altoPantalla = window.innerHeight;

    const visible = Math.max(
        0,
        Math.min(posicion.bottom, altoPantalla) -
        Math.max(posicion.top, 0)
    );

    const minimoVisible = Math.min(
        posicion.height * 0.65,
        altoPantalla * 0.55
    );

    return (
        posicion.height > 0 &&
        posicion.top < altoPantalla * 0.45 &&
        visible >= minimoVisible
    );

}

// Mostrar la sorpresa final

function mostrarRecibida() {

    estadoLogro.textContent = "Proceso completado";

    misionCumplida.hidden = false;

    if (!fotoRecibida || reducirMovimiento) return;

    function celebrarRecibida() {

        const posicion = fotoRecibida.getBoundingClientRect();

        lanzarConfeti(
            posicion.left + posicion.width / 2,
            posicion.top + posicion.height / 2,
            35,
            true
        );

    }

    if ("IntersectionObserver" in window) {

        const observadorFoto = new IntersectionObserver(
            entradas => {

                entradas.forEach(entrada => {

                    if (
                        entrada.isIntersecting &&
                        entrada.intersectionRatio >= 0.3
                    ) {

                        celebrarRecibida();

                        observadorFoto.disconnect();

                    }

                });

            },
            { threshold: 0.3 }
        );

        observadorFoto.observe(fotoRecibida);

    } else {

        setTimeout(celebrarRecibida, 500);

    }

}

// Ejecutar los procesos de la consola

function iniciarLogros() {

    if (
        logroIniciado ||
        !frasesLogros.length ||
        !avanceLogro ||
        !porcentajeLogro ||
        !estadoLogro ||
        !misionCumplida
    ) {
        return;
    }

    logroIniciado = true;

    estadoLogro.textContent = "Compilando carrera...";

    frasesLogros.forEach((frase, indice) => {

        setTimeout(() => {

            frase.classList.add("visible");

            const porcentaje = Math.round(
                ((indice + 1) / frasesLogros.length) * 100
            );

            avanceLogro.style.width = porcentaje + "%";

            porcentajeLogro.textContent = porcentaje + "%";

            if (porcentaje === 100) {

                setTimeout(() => {

                    mostrarRecibida();

                }, reducirMovimiento ? 0 : 700);

            }

        }, reducirMovimiento ? 0 : (indice + 1) * 700);

    });

}

// Esperar hasta que el invitado llegue a la consola

function comprobarLogros() {

    if (logroIniciado) return;

    if (consolaVisible()) {

        if (esperaLogros === null) {

            esperaLogros = setTimeout(() => {

                esperaLogros = null;

                // Volver a comprobar antes de iniciar

                if (consolaVisible()) {

                    iniciarLogros();

                }

            }, reducirMovimiento ? 0 : 800);

        }

    } else {

        // Cancelar si el usuario se aleja de la consola

        clearTimeout(esperaLogros);

        esperaLogros = null;

    }

}

// Evitar comprobaciones excesivas durante el scroll

function revisarPosicionLogros() {

    if (logroIniciado || comprobacionPendiente) {
        return;
    }

    comprobacionPendiente = true;

    requestAnimationFrame(() => {

        comprobacionPendiente = false;

        comprobarLogros();

    });

}

window.addEventListener(
    "scroll",
    revisarPosicionLogros,
    { passive: true }
);

window.addEventListener(
    "resize",
    revisarPosicionLogros
);

document.addEventListener(
    "visibilitychange",
    revisarPosicionLogros
);

window.addEventListener(
    "load",
    revisarPosicionLogros
);

if ("ResizeObserver" in window && consolaPython) {

    const observadorTamano = new ResizeObserver(
        revisarPosicionLogros
    );

    observadorTamano.observe(consolaPython);

}

// =====================================
// FECHA DE LA RECIBIDA
// =====================================

const fechaEvento = new Date(
    "2026-12-28T17:30:00-03:00"
).getTime();

// =====================================
// CUENTA REGRESIVA
// =====================================

function actualizarContador() {

    const diferencia = Math.max(
        0,
        fechaEvento - Date.now()
    );

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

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

    if (diferencia === 0) {

        const tituloContador = document.querySelector(
            "#sorpresa-contador h2"
        );

        if (tituloContador) {

            tituloContador.textContent =
                "¡Llegó el gran día!";

        }

    }

}

actualizarContador();

setInterval(actualizarContador, 1000);

// =====================================
// GATITO Y CUENTA REGRESIVA SORPRESA
// =====================================

const revelarContador = document.getElementById(
    "revelar-contador"
);

const sorpresaContador = document.getElementById(
    "sorpresa-contador"
);

const gatito = document.querySelector(".gatito");

function mostrarContador() {

    if (!sorpresaContador || !sorpresaContador.hidden) {
        return;
    }

    sorpresaContador.hidden = false;

    if (revelarContador) {

        revelarContador.setAttribute(
            "aria-expanded",
            "true"
        );

        const textoGlobo = revelarContador.querySelector(
            "small"
        );

        if (textoGlobo) {

            textoGlobo.textContent =
                "¡Cada vez falta menos! ♡";

        }

    }

    actualizarContador();

    if (gatito) {

        const posicion = gatito.getBoundingClientRect();

        lanzarConfeti(
            posicion.left + posicion.width / 2,
            posicion.top + posicion.height / 2,
            20,
            true
        );

    }

}

// Mostrar al tocar el globito

if (revelarContador) {

    revelarContador.addEventListener(
        "click",
        mostrarContador
    );

}

// Mostrar al tocar el gatito

if (gatito) {

    gatito.style.cursor = "pointer";

    gatito.setAttribute("role", "button");

    gatito.setAttribute("tabindex", "0");

    gatito.setAttribute(
        "aria-label",
        "Descubrir cuánto falta para la recibida"
    );

    gatito.addEventListener(
        "click",
        mostrarContador
    );

    gatito.addEventListener("keydown", evento => {

        if (evento.key === "Enter" || evento.key === " ") {

            evento.preventDefault();

            mostrarContador();

        }

    });

}

// =====================================
// BOTONES PARA AVANZAR ENTRE SECCIONES
// =====================================

const seccionesInvitacion = document.querySelectorAll(
    "#invitacion > section"
);

seccionesInvitacion.forEach(seccion => {

    const boton = document.createElement("button");

    boton.type = "button";

    boton.className = "boton-bajar";

    boton.setAttribute(
        "aria-label",
        "Ir a la siguiente sección"
    );

    boton.innerHTML = `
        <small>Seguí descubriendo</small>
        <span>⌄</span>
    `;

    boton.addEventListener("click", () => {

        let siguiente = seccion.nextElementSibling;

        while (siguiente && siguiente.hidden) {

            siguiente = siguiente.nextElementSibling;

        }

        if (siguiente) {

            siguiente.scrollIntoView({

                behavior: reducirMovimiento
                    ? "instant"
                    : "smooth",

                block: "start"

            });

        }

    });

    seccion.appendChild(boton);

});
