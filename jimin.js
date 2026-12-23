
(() => {
    "use strict";

    // MENSAJES DEL ASISTENTE

    const mensajes = [
        {
            selector: ".portada",
            estado: "saludo",
            texto: "¡Hola! Soy Jimin.exe, tu asistente. Lu me dejó a cargo de todo."
        },
        {
            selector: ".mensaje",
            estado: "normal",
            texto: "Seguí leyendo. Tranqui, acá no hay que rendir ningún final."
        },
        {
            selector: ".logros",
            estado: "nervioso",
            texto: "Esperá a que termine de cargar. No toques nada, que por fin funciona."
        },
        {
            selector: ".cuenta-regresiva",
            estado: "instruccion",
            texto: "Tocá al gatito para descubrir cuánto falta. Está más nervioso que Lu."
        },
        {
            selector: ".evento",
            estado: "instruccion",
            texto: "Guardá la fecha en tu memoria permanente. Nada de RAM."
        },
        {
            selector: ".restricciones",
            estado: "enojado",
            texto: "Leé las instrucciones. No queremos terminar desinstalados del instituto."
        },
        {
            selector: ".confirmacion",
            estado: "fiesta",
            texto: "¡Confirmá tu asistencia! No me hagas ir a buscarte."
        },
        {
            selector: "footer",
            estado: "saludo",
            texto: "Mi trabajo aquí ha terminado. Ahora me deben un sueldo. ♡"
        }
    ];

    // DISEÑO DEL ASISTENTE

    const estilos = document.createElement("style");

    estilos.textContent = `
        #jimin-asistente {
            position: fixed;
            bottom: calc(18px + env(safe-area-inset-bottom));
            left: 12px;
            z-index: 1100;
            display: flex;
            align-items: flex-end;
            gap: 6px;
            max-width: calc(100vw - 85px);
            pointer-events: none;
            font-family: Montserrat, sans-serif;
        }

        #jimin-asistente[hidden],
        #jimin-dialogo[hidden] {
            display: none !important;
        }

        #jimin-personaje {
            width: 85px;
            flex-shrink: 0;
            border: none;
            padding: 0;
            background: transparent;
            cursor: pointer;
            pointer-events: auto;
            -webkit-tap-highlight-color: transparent;
        }

        #jimin-personaje svg {
            display: block;
            width: 100%;
            height: auto;
            overflow: visible;
            filter: drop-shadow(0 0 5px #b58ad970);
            animation: jimin-flotar 3s ease-in-out infinite;
        }

        #jimin-dialogo {
            position: relative;
            width: 230px;
            min-width: 0;
            margin-bottom: 20px;
            padding: 12px;
            border: 1px solid #9464bf;
            border-radius: 12px;
            background: #30213f;
            color: #f4eaff;
            text-align: left;
            box-shadow: 0 5px 20px #00000040;
            pointer-events: auto;
            animation: jimin-aparecer .3s ease;
        }

        #jimin-dialogo::before {
            content: "";
            position: absolute;
            left: -6px;
            bottom: 15px;
            width: 10px;
            height: 10px;
            background: #30213f;
            border-left: 1px solid #9464bf;
            border-bottom: 1px solid #9464bf;
            transform: rotate(45deg);
        }

        .jimin-cabecera {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
            margin-bottom: 8px;
        }

        .jimin-nombre {
            font-family: monospace;
            font-size: 11px;
            color: #d9b8ff;
            font-weight: bold;
        }

        #jimin-cerrar {
            border: none;
            background: transparent;
            color: #d9b8ff;
            font-size: 20px;
            min-width: 28px;
            min-height: 28px;
            cursor: pointer;
        }

        #jimin-texto {
            margin: 0;
            color: #f4eaff;
            font-size: 11px;
            line-height: 1.6;
        }

        #jimin-asistente[data-estado="fiesta"] svg {
            animation: jimin-saltar .6s ease-in-out infinite;
        }

        #jimin-asistente[data-estado="enojado"] svg {
            animation: jimin-enojado .35s ease 3;
        }

        #jimin-asistente[data-estado="nervioso"] svg {
            animation: jimin-enojado .5s ease 3;
        }

        #jimin-ojos {
            transform-box: fill-box;
            transform-origin: center;
            animation: jimin-parpadear 5s infinite;
        }

        @keyframes jimin-flotar {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }

        @keyframes jimin-saltar {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-12px) rotate(4deg); }
        }

        @keyframes jimin-enojado {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-2px); }
            75% { transform: translateX(2px); }
        }

        @keyframes jimin-parpadear {
            0%, 45%, 49%, 100% { transform: scaleY(1); }
            47% { transform: scaleY(.1); }
        }

        @keyframes jimin-aparecer {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 480px) {
            #jimin-personaje {
                width: 62px;
            }

            #jimin-dialogo {
                width: 190px;
                padding: 9px;
                margin-bottom: 8px;
            }

            #jimin-texto {
                font-size: 11px;
            }

            #jimin-asistente {
                left: 6px;
                bottom: calc(10px + env(safe-area-inset-bottom));
            }
        }

        @media (prefers-reduced-motion: reduce) {
            #jimin-asistente * {
                animation: none !important;
            }
        }
    `;

    document.head.appendChild(estilos);

    // CREAR EL ASISTENTE

    const asistente = document.createElement("aside");

    asistente.id = "jimin-asistente";
    asistente.hidden = true;
    asistente.dataset.estado = "saludo";

    asistente.innerHTML = `
        <button id="jimin-personaje"
                type="button"
                aria-label="Abrir o cerrar asistente"
                aria-controls="jimin-dialogo"
                aria-expanded="false">
        </button>

        <div id="jimin-dialogo" hidden>

            <div class="jimin-cabecera">
                <span class="jimin-nombre">
                    ● JIMIN.EXE
                </span>

                <button id="jimin-cerrar"
                        type="button"
                        aria-label="Minimizar asistente">
                    ×
                </button>
            </div>

            <p id="jimin-texto"
               aria-live="polite"></p>

        </div>
    `;

    document.body.appendChild(asistente);

    const personaje = document.getElementById("jimin-personaje");
    const dialogo = document.getElementById("jimin-dialogo");
    const texto = document.getElementById("jimin-texto");
    const cerrar = document.getElementById("jimin-cerrar");

    const sinMovimiento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // DIBUJAR A JIMIN MEDIANTE SVG

    function dibujarJimin(estado) {

        let ojos = `
            <rect x="16" y="20" width="4" height="4" fill="#392535"/>
            <rect x="28" y="20" width="4" height="4" fill="#392535"/>
            <rect x="16" y="20" width="1" height="1" fill="white"/>
            <rect x="28" y="20" width="1" height="1" fill="white"/>
        `;

        let boca = `
            <path d="M21 25H28V27H26V29H23V27H21Z"
                  fill="#c9637c"/>
        `;

        let brazos = `
            <path d="M14 35H18V42H12V37H14Z"
                  fill="#9760c4"/>
            <path d="M30 35H34V37H36V42H30Z"
                  fill="#9760c4"/>
            <rect x="12" y="42" width="4" height="3" fill="#f5c5a9"/>
            <rect x="32" y="42" width="4" height="3" fill="#f5c5a9"/>
        `;

        let detalles = "";

        if (estado === "saludo" || estado === "fiesta") {

            brazos = `
                <path d="M30 35H34V31H37V26H41V33H38V38H33V41H30Z"
                      fill="#9760c4"/>
                <rect x="37" y="25" width="4" height="4" fill="#f5c5a9"/>

                <path d="M15 35H12V31H9V27H5V34H9V38H12V41H15Z"
                      fill="#9760c4"/>
                <rect x="5" y="25" width="4" height="4" fill="#f5c5a9"/>
            `;
        }

        if (estado === "fiesta") {

            ojos = `
                <path d="M15 22V20H21V22H19V21H17V22Z"
                      fill="#392535"/>
                <path d="M27 22V20H33V22H31V21H29V22Z"
                      fill="#392535"/>
            `;

            boca = `
                <rect x="21" y="25" width="7" height="4" fill="#b94c68"/>
                <rect x="22" y="25" width="5" height="1" fill="#fff4ee"/>
            `;

            detalles = `
                <path d="M4 5V11M1 8H7M44 9V15M41 12H47"
                      stroke="#d9b8ff"
                      stroke-width="2"/>
            `;
        }

        if (estado === "instruccion") {

            brazos = `
                <path d="M31 35H35V39H40V42H31Z"
                      fill="#9760c4"/>
                <rect x="39" y="38" width="4" height="4" fill="#f5c5a9"/>
                <rect x="42" y="41" width="1" height="5" fill="#f5c5a9"/>
                <rect x="11" y="36" width="5" height="7" fill="#9760c4"/>
            `;

            detalles = `
                <rect x="14" y="19" width="9" height="6"
                      fill="none" stroke="#392535"/>
                <rect x="26" y="19" width="9" height="6"
                      fill="none" stroke="#392535"/>
                <path d="M23 21H26" stroke="#392535"/>
            `;
        }

        if (estado === "enojado") {

            ojos = `
                <path d="M15 19H17V20H21V22H16V21H15Z"
                      fill="#392535"/>
                <path d="M27 20H31V19H33V21H32V22H27Z"
                      fill="#392535"/>
            `;

            boca = `
                <rect x="22" y="26" width="5" height="2" fill="#9e4d60"/>
            `;

            brazos = `
                <path d="M14 35H18V37H30V35H34V40H28V42H20V40H14Z"
                      fill="#71439d"/>
                <rect x="18" y="37" width="4" height="3" fill="#f5c5a9"/>
                <rect x="27" y="37" width="4" height="3" fill="#f5c5a9"/>
            `;

            detalles = `
                <path d="M40 5V8H43M46 5V8H44M40 14V11H43M46 14V11H44"
                      fill="none"
                      stroke="#db81d8"
                      stroke-width="1.5"/>
            `;
        }

        if (estado === "nervioso") {

            boca = `
                <rect x="22" y="26" width="4" height="3" fill="#9e4d60"/>
            `;

            detalles = `
                <path d="M37 19H39V22H40V25H36V22H37Z"
                      fill="#a9d9ff"/>
            `;
        }

        personaje.innerHTML = `
            <svg viewBox="0 0 48 54"
                 xmlns="http://www.w3.org/2000/svg"
                 aria-hidden="true"
                 shape-rendering="crispEdges">

                <path d="M15 4H33V7H38V12H41V24H37V31H32V34H36V38H40V45H34V50H27V46H21V50H13V45H8V38H12V34H16V31H11V24H7V12H10V7H15Z"
                      fill="#f5eaff"/>

                <path d="M16 6H32V9H36V13H39V23H35V30H30V34H35V39H38V43H32V48H28V44H20V48H15V43H10V39H14V34H18V30H13V23H9V13H12V9H16Z"
                      fill="#24162d"/>

                <!-- Cara -->

                <path d="M15 10H33V13H36V24H33V29H28V31H20V29H15V25H12V14H15Z"
                      fill="#f5c5a9"/>

                <!-- Pelo rubio -->

                <path d="M12 12H15V9H19V7H30V9H35V12H38V20H34V17H30V13H27V10H23V15H20V19H16V22H12Z"
                      fill="#c8a58d"/>

                <path d="M15 12H20V9H26V11H22V15H18V18H14ZM29 10H32V12H35V15H33V13H29Z"
                      fill="#f0d8bd"/>

                <!-- Mejillas -->

                <rect x="15" y="24" width="4" height="2" fill="#e78c99"/>
                <rect x="29" y="24" width="4" height="2" fill="#e78c99"/>

                <g id="jimin-ojos">
                    ${ojos}
                </g>

                ${boca}

                <!-- Aritos -->

                <rect x="12" y="26" width="2" height="3" fill="#e9d8fa"/>
                <rect x="34" y="26" width="2" height="3" fill="#e9d8fa"/>

                <!-- Buzo violeta -->

                <path d="M18 32H30V34H33V42H15V34H18Z"
                      fill="#9760c4"/>

                <path d="M18 33H21V36H27V33H30V37H28V39H20V37H18Z"
                      fill="#c6a1ed"/>

                <rect x="21" y="37" width="1" height="4" fill="#f3e5ff"/>
                <rect x="26" y="37" width="1" height="4" fill="#f3e5ff"/>

                <!-- Pantalones -->

                <rect x="16" y="42" width="7" height="5" fill="#42334e"/>
                <rect x="25" y="42" width="7" height="5" fill="#42334e"/>

                <!-- Zapatillas -->

                <rect x="14" y="47" width="9" height="2" fill="#e9d8fa"/>
                <rect x="25" y="47" width="9" height="2" fill="#e9d8fa"/>

                ${brazos}
                ${detalles}

            </svg>
        `;
    }

    // ESCRITURA ANIMADA

    let intervaloTexto;
    let tiempoCerrar;
    let mensajeActual = "";
    let minimizado = false;

    function escribirMensaje(mensaje) {

        clearInterval(intervaloTexto);

        texto.textContent = "";

        if (sinMovimiento) {
            texto.textContent = mensaje;
            return;
        }

        const letras = Array.from(mensaje);
        let indice = 0;

        intervaloTexto = setInterval(() => {

            texto.textContent += letras[indice];
            indice++;

            if (indice >= letras.length) {
                clearInterval(intervaloTexto);
            }

        }, 25);
    }

    function ocultarDialogo() {

        clearTimeout(tiempoCerrar);
        clearInterval(intervaloTexto);

        dialogo.hidden = true;

        personaje.setAttribute(
            "aria-expanded", "false"
        );
    }

    function abrirDialogo() {

        clearTimeout(tiempoCerrar);

        dialogo.hidden = false;

        personaje.setAttribute(
            "aria-expanded", "true"
        );

        escribirMensaje(mensajeActual);

        // Se oculta solo para no tapar la pantalla.

        tiempoCerrar = setTimeout(
            ocultarDialogo,
            12000
        );
    }

    function mostrarMensaje(mensaje, estado) {

        mensajeActual = mensaje;

        asistente.dataset.estado = estado;

        dibujarJimin(estado);

        if (!minimizado) {
            abrirDialogo();
        }
    }

    // ABRIR Y MINIMIZAR

    cerrar.addEventListener("click", () => {

        minimizado = true;
        ocultarDialogo();

    });

    personaje.addEventListener("click", () => {

        if (dialogo.hidden) {

            minimizado = false;
            abrirDialogo();

        } else {

            minimizado = true;
            ocultarDialogo();

        }
    });

    // DETECTAR LA SECCIÓN VISIBLE

    let seccionActual = "";
    let iniciado = false;
    let pendiente = false;

    function detectarSeccion() {

        if (!iniciado) return;

        let seleccionada = null;
        let mayorVisibilidad = 0;

        mensajes.forEach(mensaje => {

            const elemento = document.querySelector(
                "#invitacion " + mensaje.selector
            );

            if (!elemento || elemento.hidden) return;

            const posicion = elemento.getBoundingClientRect();

            const visible = Math.max(
                0,
                Math.min(posicion.bottom, window.innerHeight)
                - Math.max(posicion.top, 0)
            );

            if (visible > mayorVisibilidad) {

                mayorVisibilidad = visible;
                seleccionada = mensaje;

            }

        });

        if (
            seleccionada &&
            seleccionada.selector !== seccionActual
        ) {

            seccionActual = seleccionada.selector;

            mostrarMensaje(
                seleccionada.texto,
                seleccionada.estado
            );
        }
    }

    function actualizarSeccion() {

        if (pendiente) return;

        pendiente = true;

        requestAnimationFrame(() => {

            detectarSeccion();
            pendiente = false;

        });
    }

    window.addEventListener(
        "scroll",
        actualizarSeccion,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        actualizarSeccion
    );

    // INICIAR AL ABRIR LA INVITACIÓN

    const invitacion = document.getElementById("invitacion");

    function iniciarJimin() {

        if (!invitacion || invitacion.hidden || iniciado) {
            return;
        }

        iniciado = true;

        asistente.hidden = false;

        detectarSeccion();
    }

    if (invitacion) {

        const observador = new MutationObserver(iniciarJimin);

        observador.observe(invitacion, {
            attributes: true,
            attributeFilter: ["hidden"]
        });

        iniciarJimin();
    }

})();
