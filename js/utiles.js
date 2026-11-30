var titulosCabecera = ["NICKNAME", "NIVEL", "MONEDAS", "XP TOTAL", "PARTIDAS JUGADAS", "PARTIDAS GANADAS", "RACHA ACTUAL", "MEJOR RACHA"];
var hangmanStep = 1;
var hangmanFail = 0;
var palabraSecreta = "";
var xpPartida = 0;
var monedasPartida = 0;
var nombresColumnasClasificacion = ["USERNAME", "NIVEL", "MONEDAS", "XP", "PARTIDAS JUGADAS", "PARTIDAS GANADAS", "RACHA ACTUAL", "MEJOR RACHA"];
var columnasBD = ["username", "nivel", "monedas", "xp_total", "partidas_jugadas", "partidas_ganadas", "racha_actual", "mejor_racha"];
var filaSeleccionadaBan = null;
var usuarioEditandoOriginal = null;
var paseDatosUsuario = null;
var inventarioBoletinCache = [];
var COSTE_BOLETIN = 100;

var REQUISITOS_PASE_SKINS = {
    "cursor-tiza": { nivel: 10, nombre: "Tiza Blanca" },
    "tema-nordico": { nivel: 20, nombre: "Azul Nórdico" },
    "cursor-dorada": { nivel: 30, nombre: "Tiza Dorada" },
    "cursor-mazo": { nivel: 40, nombre: "Mazo de Juez" },
    "tema-nocturno": { nivel: 50, nombre: "Modo Nocturno" },
    "hangman-neon": { nivel: 60, nombre: "Tiza Neón" },
    "cursor-pluma": { nivel: 70, nombre: "Pluma Estilográfica" },
    "hangman-rojo": { nivel: 80, nombre: "Tinta Carmesí" },
    "tema-imperial": { nivel: 90, nombre: "Dorado Imperial" },
    "hangman-dorado": { nivel: 100, nombre: "Trazo Dorado" }
};

var REQUISITOS_PASE_TITULOS = {
    "PASANTE NOVATO": 5,
    "DEFENSOR DE OFICIO": 15,
    "LETRADO ASTUTO": 25,
    "FISCAL DE HIERRO": 35,
    "MAESTRO DEL ESTRADO": 45,
    "AZOTE DEL JURADO": 55,
    "JUEZ IMPLACABLE": 65,
    "MAGISTRADO SUPREMO": 75,
    "LEYENDA DEL TRIBUNAL": 85,
    "SEÑOR DE LA CORTE": 95
};

var ITEMS_GACHA_EXCLUSIVOS = {
    titulo: {
        "ABOGADO DIABLO": "ABOGADO DIABLO",
        "AZOTE DE FISCALES": "AZOTE DE FISCALES",
        "SEÑOR DEL ESTRADO": "SEÑOR DEL ESTRADO"
    },
    mouse_skin: {
        "cursor-esmeralda": "Tiza Esmeralda",
        "cursor-rubi": "Pluma Rubí",
        "cursor-sombra": "Puntero Sombrío"
    },
    color_skin: {
        "tema-esmeralda": "Pizarra Esmeralda",
        "tema-carmin": "Audiencia Carmesí",
        "tema-medianoche": "Sala Medianoche"
    }
};

var POOLS_CAJAS = {
    titulos: {
        monedas: [
            { nombre: "Fianza Devuelta (+40 🪙)", monedas: 40, rareza: "COMUN" },
            { nombre: "Minuta del Juzgado (+75 🪙)", monedas: 75, rareza: "RARO" },
            { nombre: "Honorarios de Corte (+160 🪙)", monedas: 160, rareza: "LEGENDARIO" }
        ],
        comun: [
            { tipo: "titulo", valor: "PASANTE NOVATO", nombre: "Título: PASANTE NOVATO", rareza: "COMUN" }
        ],
        raro: [
            { tipo: "titulo", valor: "ABOGADO DIABLO", nombre: "Título: ABOGADO DIABLO", rareza: "RARO" }
        ],
        epico: [
            { tipo: "titulo", valor: "AZOTE DE FISCALES", nombre: "Título: AZOTE DE FISCALES", rareza: "EPICO" }
        ],
        legendario: [
            { tipo: "titulo", valor: "MAGISTRADO SUPREMO", nombre: "Título: MAGISTRADO SUPREMO", rareza: "LEGENDARIO" },
            { tipo: "titulo", valor: "SEÑOR DEL ESTRADO", nombre: "Título: SEÑOR DEL ESTRADO", rareza: "LEGENDARIO" }
        ]
    },
    temas: {
        monedas: [
            { nombre: "Tinta Sobrante (+35 🪙)", monedas: 35, rareza: "COMUN" },
            { nombre: "Subvención de Papel (+70 🪙)", monedas: 70, rareza: "RARO" },
            { nombre: "Arca del Archivo (+150 🪙)", monedas: 150, rareza: "LEGENDARIO" }
        ],
        comun: [
            { tipo: "color_skin", valor: "tema-nordico", nombre: "Azul Nórdico", rareza: "COMUN" }
        ],
        raro: [
            { tipo: "color_skin", valor: "tema-esmeralda", nombre: "Pizarra Esmeralda", rareza: "RARO" }
        ],
        epico: [
            { tipo: "color_skin", valor: "tema-carmin", nombre: "Audiencia Carmesí", rareza: "EPICO" }
        ],
        legendario: [
            { tipo: "color_skin", valor: "tema-medianoche", nombre: "Sala Medianoche", rareza: "LEGENDARIO" }
        ]
    },
    punteros: {
        monedas: [
            { nombre: "Resto de Tiza (+40 🪙)", monedas: 40, rareza: "COMUN" },
            { nombre: "Propina de Secretaría (+80 🪙)", monedas: 80, rareza: "RARO" },
            { nombre: "Pluma de Oro (+170 🪙)", monedas: 170, rareza: "LEGENDARIO" }
        ],
        comun: [
            { tipo: "mouse_skin", valor: "cursor-tiza", nombre: "Tiza Blanca", rareza: "COMUN" }
        ],
        raro: [
            { tipo: "mouse_skin", valor: "cursor-esmeralda", nombre: "Tiza Esmeralda", rareza: "RARO" }
        ],
        epico: [
            { tipo: "mouse_skin", valor: "cursor-rubi", nombre: "Pluma Rubí", rareza: "EPICO" }
        ],
        legendario: [
            { tipo: "mouse_skin", valor: "cursor-sombra", nombre: "Puntero Sombrío", rareza: "LEGENDARIO" }
        ]
    }
};

function normalizarTitulo(titulo) {
    if (!titulo || titulo === "ASPIRANTE") return "NOVATO";
    return titulo;
}

function esItemGachaExclusivo(tipo, valor) {
    return Boolean(ITEMS_GACHA_EXCLUSIVOS[tipo] && ITEMS_GACHA_EXCLUSIVOS[tipo][valor]);
}

function obtenerNombreGacha(tipo, valor) {
    return (ITEMS_GACHA_EXCLUSIVOS[tipo] && ITEMS_GACHA_EXCLUSIVOS[tipo][valor]) || valor;
}

function checkLogin() {
    var loginUser = document.getElementById('loginUser').value;
    var loginPass = document.getElementById('loginPass').value;

    if (loginUser === 'admin' && loginPass === 'admin') {
        sessionStorage.setItem('username', 'admin');
        window.location.href = 'admin.panel.html';
        return;
    }

    var formData = new FormData();
    formData.append('loginUser', loginUser);
    formData.append('loginPass', loginPass);

    fetch('php/getUserId.php', {
        method: 'POST',
        body: formData
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        if (data.success) {
            sessionStorage.setItem('username', loginUser);
            sessionStorage.setItem('userId', data.id);
            window.location.href = 'mainMenu.html';
        } else {
            alert('Usuario o contraseña incorrectos');
        }
    });
}

function cambiarContraseña() {
    var userId = sessionStorage.getItem("userId");
    var nuevaPass = document.getElementById("nuevaPass").value;

    var datos = new FormData();
    datos.append("id", userId);
    datos.append("nuevaPass", nuevaPass);

    fetch("php/changePass.php", {
        method: "POST",
        body: datos
    })
    .then(function(respuesta) {
        return respuesta.json();
    })
    .then(function(data) {
        if (data.success == true) {
            alert("Contraseña modificada con éxito");
        } else {
            alert("Error al cambiar la contraseña");
        }
    });
}

function cambiarUsername() {
    var userId = sessionStorage.getItem("userId");
    var nuevoUsername = document.getElementById("nuevaUsername").value;

    var datos = new FormData();
    datos.append("id", userId);
    datos.append("nuevaUsername", nuevoUsername);

    fetch("php/changeUser.php", {
        method: "POST",
        body: datos
    })
    .then(function(respuesta) {
        return respuesta.json();
    })
    .then(function(data) {
        if (data.success == true) {
            sessionStorage.setItem("username", nuevoUsername);
            alert("Nombre de usuario modificado con éxito");
        } else {
            alert("Error al cambiar el nombre de usuario");
        }
    });
}

function tablaClasificacion() {
    fetch("php/getAllUsers.php")
        .then(response => response.json())
        .then(datos => {
            var contenido = document.getElementById("contenido");
            contenido.innerHTML = "";
            var tabla = document.createElement('table');
            tabla.setAttribute('border', '1');
            tabla.setAttribute('cellpadding', '5');
            contenido.appendChild(tabla);

            if (datos.length > 0) {
                var filaCabecera = document.createElement('tr');
                tabla.appendChild(filaCabecera);

                for (var i = 0; i < titulosCabecera.length; i++) {
                    var celdaCabecera = document.createElement('th');
                    celdaCabecera.textContent = titulosCabecera[i];
                    filaCabecera.appendChild(celdaCabecera);
                }
            }

            datos.forEach(usuario => {
                if (usuario.username === "admin")
                    return;

                var fila = document.createElement('tr');
                tabla.appendChild(fila);

                var columnasVisibles = ["username", "nivel", "monedas", "xp_total", "partidas_jugadas", "partidas_ganadas", "racha_actual", "mejor_racha"];

                columnasVisibles.forEach((columna, idx) => {
                    var celda = document.createElement('td');

                    if (idx === 0) {
                        var nombreBase = usuario.username;
                        var tituloDirecto = usuario.titulo_skin || usuario.titulo;

                        var spanNombre = document.createElement("div");
                        spanNombre.textContent = nombreBase;
                        spanNombre.style.fontWeight = "bold";

                        var spanTitulo = document.createElement("div");
                        spanTitulo.style.color = "#c084fc";
                        spanTitulo.style.fontSize = "0.85em";
                        spanTitulo.style.fontWeight = "bold";

                        celda.appendChild(spanNombre);
                        celda.appendChild(spanTitulo);

                        if (tituloDirecto) {
                            spanTitulo.textContent = "(" + normalizarTitulo(tituloDirecto) + ")";
                        } else if (usuario.id) {
                            spanTitulo.textContent = "(NOVATO)";
                            fetch("php/getPlayerTitle.php?id=" + usuario.id)
                                .then(r => r.json())
                                .then(t => {
                                    spanTitulo.textContent = "(" + normalizarTitulo(t && t.titulo_skin) + ")";
                                })
                                .catch(() => {});
                        } else {
                            spanTitulo.textContent = "(NOVATO)";
                        }
                    } else {
                        celda.textContent = usuario[columna];
                    }

                    fila.appendChild(celda);
                });
            });
        })
        .catch(error => console.log("Error al obtener los datos:", error));
}

function actualizarTabla() {
    var filtro = document.getElementById("leaderboardFilter").value;
    document.getElementById('contenido').value = "";

    fetch("php/getAllUsersFiltered.php?orden=" + filtro)
        .then(response => response.json())
        .then(datos => {
            var contenido = document.getElementById("contenido");
            contenido.innerHTML = "";
            var tabla = document.createElement('table');
            tabla.setAttribute('border', '1');
            tabla.setAttribute('cellpadding', '5');
            contenido.appendChild(tabla);

            if (datos.length > 0) {
                var filaCabecera = document.createElement('tr');
                tabla.appendChild(filaCabecera);

                for (var i = 0; i < titulosCabecera.length; i++) {
                    var celdaCabecera = document.createElement('th');
                    celdaCabecera.textContent = titulosCabecera[i];
                    filaCabecera.appendChild(celdaCabecera);
                }
            }

            datos.forEach(usuario => {
                if (usuario.username === "admin") return;

                var fila = document.createElement('tr');
                tabla.appendChild(fila);

                var columnasVisibles = ["username", "nivel", "monedas", "xp_total", "partidas_jugadas", "partidas_ganadas", "racha_actual", "mejor_racha"];

                columnasVisibles.forEach((columna, idx) => {
                    var celda = document.createElement('td');

                    if (idx === 0) {
                        var nombreBase = usuario.username;
                        var tituloDirecto = usuario.titulo_skin || usuario.titulo;

                        var spanNombre = document.createElement("div");
                        spanNombre.textContent = nombreBase;
                        spanNombre.style.fontWeight = "bold";

                        var spanTitulo = document.createElement("div");
                        spanTitulo.style.color = "#c084fc";
                        spanTitulo.style.fontSize = "0.85em";
                        spanTitulo.style.fontWeight = "bold";

                        celda.appendChild(spanNombre);
                        celda.appendChild(spanTitulo);

                        if (tituloDirecto) {
                            spanTitulo.textContent = "(" + normalizarTitulo(tituloDirecto) + ")";
                        } else if (usuario.id) {
                            spanTitulo.textContent = "(NOVATO)";
                            fetch("php/getPlayerTitle.php?id=" + usuario.id)
                                .then(r => r.json())
                                .then(t => {
                                    spanTitulo.textContent = "(" + normalizarTitulo(t && t.titulo_skin) + ")";
                                })
                                .catch(() => {});
                        } else {
                            spanTitulo.textContent = "(NOVATO)";
                        }
                    } else {
                        celda.textContent = usuario[columna];
                    }

                    fila.appendChild(celda);
                });
            });
        })
        .catch(error => console.log("Error al obtener los datos:", error));
}

function generarTeclado() {
    var teclas = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
    var teclado = document.getElementById('teclado');

    hangmanStep = 1;
    hangmanFail = 0;
    xpPartida = 0;
    monedasPartida = 0;

    getRandomWord();

    for (var i = 0; i < teclas.length; i++) {
        var tecla = document.createElement('button');
        tecla.setAttribute('onclick', 'clickTecla(this)');
        tecla.textContent = teclas[i];
        teclado.appendChild(tecla);
    }
}

function clickTecla(tecla) {
    tecla.disabled = true;
    var letra = tecla.textContent;

    if (palabraSecreta.includes(letra)) {
        tecla.style.backgroundColor = "#16a34a";
        tecla.style.borderColor = "#4ade80";
        tecla.style.color = "#ffffff";
        tecla.style.opacity = "0.85";

        var guionesActuales = document.getElementById('palabra').textContent.split(" ");
        var nuevoTexto = "";

        for (var i = 0; i < palabraSecreta.length; i++) {
            if (palabraSecreta[i] === letra) {
                nuevoTexto += letra + " ";
                xpPartida += 2;
            } else {
                nuevoTexto += guionesActuales[i] + " ";
            }
        }
        document.getElementById('palabra').textContent = nuevoTexto.trim();
    } else {
        tecla.style.backgroundColor = "#d93848";
        tecla.style.borderColor = "#f87171";
        tecla.style.color = "#ffffff";
        xpPartida -= 1;

        var hangman = document.getElementById('hangman');
        hangman.src = 'images/hangman' + hangmanStep + '.png';
        hangmanStep++;
        hangmanFail++;
    }

    checkEndgame();
}

function getRandomWord() {
    fetch('php/getRandomWord.php')
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                console.log(data.error);
                return;
            }
            palabraSecreta = data.palabra.toUpperCase();
            document.getElementById('palabra').textContent = "_ ".repeat(palabraSecreta.length).trim();
            console.log("Palabra:", palabraSecreta);
        });
}

function checkEndgame() {
    var textoActual = document.getElementById('palabra').textContent;

    if (!textoActual.includes("_")) {
        desactivarTeclado();
        mostrarPopup(true);
    } else if (hangmanFail >= 6) {
        desactivarTeclado();
        document.getElementById('palabra').textContent = palabraSecreta.split("").join(" ");
        mostrarPopup(false);
    }
}

function mostrarPopup(victoria) {
    var modal = document.getElementById('modalOverlay');
    var titulo = document.getElementById('modalTitulo');
    var palabra = document.getElementById('modalPalabra');
    var fallos = document.getElementById('modalFallos');
    var recompensa = document.getElementById('modalRecompensa');

    if (victoria) {
        xpPartida += 10;
        monedasPartida = 20;
        titulo.textContent = "¡CASO GANADO!";
        titulo.style.color = "#16a34a";
        recompensa.textContent = "Recompensa: +" + monedasPartida + " monedas | +" + xpPartida + " XP";
    } else {
        xpPartida -= 5;
        monedasPartida = 0;
        titulo.textContent = "¡CULPABLE!";
        titulo.style.color = "#d93848";
        recompensa.textContent = "Recompensa: +" + monedasPartida + " monedas | " + xpPartida + " XP";
    }

    palabra.textContent = "Palabra: " + palabraSecreta;
    fallos.textContent = "Fallos cometidos: " + hangmanFail + " / 6";

    guardarEstadisticas(victoria);
    modal.style.display = "flex";
}

function desactivarTeclado() {
    var botones = document.querySelectorAll('#teclado button');
    for (var i = 0; i < botones.length; i++) {
        botones[i].disabled = true;
    }
}

function guardarEstadisticas(victoria) {
    var userId = sessionStorage.getItem("userId");
    var datos = new FormData();
    datos.append("id", userId);
    datos.append("xp", xpPartida);
    datos.append("monedas", monedasPartida);
    datos.append("palabra", palabraSecreta);
    datos.append("fallos", hangmanFail);

    if (victoria) {
        datos.append("victoria", 1);
    } else {
        datos.append("victoria", 0);
    }

    fetch("php/updatePlayerStats.php", {
        method: "POST",
        body: datos
    });
}

function renderizarExpedienteMenu(username, tituloEquipado) {
    document.getElementById("playerStats").innerHTML = `
        <table onclick="window.location.href = 'profileTab.html';" 
               style="width: fit-content; min-width: 230px; background: #fffef7; border: 3px solid #2b2b2b; border-radius: 16px 10px 18px 12px; box-shadow: 4px 5px 0px #8731f1; border-collapse: separate; border-spacing: 0; overflow: hidden; cursor: pointer; transition: transform 0.15s ease;">
            <tr>
                <th style="background: #8731f1; color: #ffffff; padding: 8px 16px; font-size: 1.05rem; letter-spacing: 1px; border-bottom: 2.5px solid #2b2b2b;">
                    ⚖️ EXPEDIENTE DEL ABOGADO
                </th>
            </tr>
            <tr>
                <td style="padding: 12px 18px; text-align: center;">
                    <div style="display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 6px;">
                        <span style="font-size: 1.8rem;">👨‍⚖️</span>
                        <span style="font-size: 1.35rem; font-weight: bold; color: #2b2b2b;">${username}</span>
                    </div>
                    <div style="display: inline-block; background: #f3e8ff; color: #6b21a8; border: 2px solid #8731f1; border-radius: 8px; padding: 3px 10px; font-size: 0.9rem; font-weight: bold;">
                        🏅 ${tituloEquipado}
                    </div>
                </td>
            </tr>
        </table>`;
}

function playerMenu() {
    var userId = sessionStorage.getItem("userId");
    var username = sessionStorage.getItem("username") || "Jugador";
    var tituloLocal = normalizarTitulo(localStorage.getItem("tituloSkin_" + userId));
    localStorage.setItem("tituloSkin_" + userId, tituloLocal);

    renderizarExpedienteMenu(username, tituloLocal);

    if (!userId) return;

    fetch("php/getInventarioJugador.php?id=" + userId)
        .then(res => res.json())
        .then(items => {
            inventarioBoletinCache = Array.isArray(items) ? items : [];
            return fetch("php/getPlayerTitle.php?id=" + userId);
        })
        .then(res => res.json())
        .then(data => {
            var tituloBD = normalizarTitulo(data && data.titulo_skin);
            if (!tituloEstaDesbloqueado(userId, tituloBD)) {
                tituloBD = "NOVATO";
            }
            localStorage.setItem("tituloSkin_" + userId, tituloBD);
            renderizarExpedienteMenu(username, tituloBD);
        })
        .catch(err => console.log("Error al obtener título:", err));
}

function playerStats() {
    var userId = sessionStorage.getItem("userId");

    fetch("php/getUserStats.php?id=" + userId)
        .then(response => response.json())
        .then(datos => {
            var contenedor = document.getElementById("playerStats");
            contenedor.innerHTML = "";
            var tabla = document.createElement('table');
            tabla.setAttribute('border', '1');
            tabla.setAttribute('cellpadding', '5');
            contenedor.appendChild(tabla);

            if (datos.length > 0) {
                var filaCabecera = document.createElement('tr');
                tabla.appendChild(filaCabecera);

                for (var i = 0; i < titulosCabecera.length; i++) {
                    var celdaCabecera = document.createElement('th');
                    celdaCabecera.textContent = titulosCabecera[i];
                    filaCabecera.appendChild(celdaCabecera);
                }

                datos.forEach(usuario => {
                    var fila = document.createElement('tr');
                    tabla.appendChild(fila);

                    for (var columna in usuario) {
                        if (columna === "created_at") continue;
                        var celda = document.createElement('td');
                        celda.textContent = usuario[columna];
                        fila.appendChild(celda);
                    }
                });
            }
        })
        .catch(error => console.log("Error al obtener los datos:", error));
}

function playerMatches() {
    var userId = sessionStorage.getItem("userId");

    fetch("php/getUserMatches.php?id=" + userId)
        .then(response => response.json())
        .then(datos => {
            var contenedor = document.getElementById("matches");
            contenedor.innerHTML = "";

            if (datos.length === 0) {
                var aviso = document.createElement("p");
                aviso.textContent = "Todavía no has jugado ninguna partida.";
                contenedor.appendChild(aviso);
                return;
            }

            var cabeceras = ["PALABRA", "RESULTADO", "FALLOS", "XP", "MONEDAS", "FECHA"];
            var tabla = document.createElement("table");
            tabla.setAttribute("border", "1");
            tabla.setAttribute("cellpadding", "5");

            var filaCabecera = document.createElement("tr");
            cabeceras.forEach(texto => {
                var th = document.createElement("th");
                th.textContent = texto;
                filaCabecera.appendChild(th);
            });
            tabla.appendChild(filaCabecera);

            datos.forEach(partida => {
                var fila = document.createElement("tr");

                for (var columna in partida) {
                    var td = document.createElement("td");
                    td.textContent = partida[columna];

                    if (columna === "resultado") {
                        td.style.color = (partida[columna] === "GANADA") ? "#4ade80" : "#f87171";
                    }

                    fila.appendChild(td);
                }

                tabla.appendChild(fila);
            });

            contenedor.appendChild(tabla);
        })
        .catch(error => console.log("Error al obtener las partidas:", error));
}

function tablaAdminJugadores() {
    var filtro = document.getElementById("leaderboardFilter") ? document.getElementById("leaderboardFilter").value : "";
    var url = filtro ? "php/getAllUsersFiltered.php?orden=" + filtro : "php/getAllUsers.php";

    fetch(url)
        .then(response => response.json())
        .then(datos => {
            var contenido = document.getElementById("contenido");
            contenido.innerHTML = "";
            var tabla = document.createElement('table');
            tabla.setAttribute('border', '1');
            tabla.setAttribute('cellpadding', '5');
            contenido.appendChild(tabla);

            if (datos.length > 0) {
                var filaCabecera = document.createElement('tr');
                tabla.appendChild(filaCabecera);

                for (var i = 0; i < titulosCabecera.length; i++) {
                    var celdaCabecera = document.createElement('th');
                    celdaCabecera.textContent = titulosCabecera[i];
                    filaCabecera.appendChild(celdaCabecera);
                }

                var thAcciones = document.createElement('th');
                thAcciones.textContent = "ADMIN TOOLS";
                filaCabecera.appendChild(thAcciones);
            }

            datos.forEach(usuario => {
                if (usuario.username === "admin") return;

                var fila = document.createElement('tr');
                fila.style.cursor = "pointer";
                tabla.appendChild(fila);

                for (var columna in usuario) {
                    var celda = document.createElement('td');
                    celda.textContent = usuario[columna];
                    celda.setAttribute("onclick", "abrirEdicionJugador(this.parentElement)");
                    fila.appendChild(celda);
                }

                var celdaBan = document.createElement('td');
                var btnBan = document.createElement('button');
                btnBan.textContent = "BAN";
                btnBan.style.backgroundColor = "#d93848";
                btnBan.style.color = "#ffffff";
                btnBan.style.border = "2px solid #2b2b2b";
                btnBan.style.borderRadius = "6px";
                btnBan.style.padding = "4px 10px";
                btnBan.style.fontWeight = "bold";
                btnBan.style.cursor = "pointer";
                btnBan.setAttribute("onclick", "showBanReason(this)");

                celdaBan.appendChild(btnBan);
                fila.appendChild(celdaBan);
            });

            if (document.getElementById("buscadorJugador")) {
                filtrarJugadoresAdmin();
            }
        })
        .catch(error => console.log("Error al obtener los datos:", error));
}

function abrirEdicionJugador(fila) {
    usuarioEditandoOriginal = fila.cells[0].textContent;
    document.getElementById("editTituloUser").textContent = usuarioEditandoOriginal;

    document.getElementById("edit_username").value = fila.cells[0].textContent;
    document.getElementById("edit_nivel").value = fila.cells[1].textContent;
    document.getElementById("edit_monedas").value = fila.cells[2].textContent;
    document.getElementById("edit_xp_total").value = fila.cells[3].textContent;
    document.getElementById("edit_partidas_jugadas").value = fila.cells[4].textContent;
    document.getElementById("edit_partidas_ganadas").value = fila.cells[5].textContent;
    document.getElementById("edit_racha_actual").value = fila.cells[6].textContent;
    document.getElementById("edit_mejor_racha").value = fila.cells[7].textContent;

    document.getElementById("editPlayerBox").hidden = false;
}

function cerrarEdicionJugador() {
    usuarioEditandoOriginal = null;
    document.getElementById("editPlayerBox").hidden = true;
}

function guardarEdicionJugador() {
    if (!usuarioEditandoOriginal) return;

    var datos = new FormData();
    datos.append("usernameOriginal", usuarioEditandoOriginal);
    datos.append("username", document.getElementById("edit_username").value.trim());
    datos.append("nivel", document.getElementById("edit_nivel").value);
    datos.append("monedas", document.getElementById("edit_monedas").value);
    datos.append("xp_total", document.getElementById("edit_xp_total").value);
    datos.append("partidas_jugadas", document.getElementById("edit_partidas_jugadas").value);
    datos.append("partidas_ganadas", document.getElementById("edit_partidas_ganadas").value);
    datos.append("racha_actual", document.getElementById("edit_racha_actual").value);
    datos.append("mejor_racha", document.getElementById("edit_mejor_racha").value);

    fetch("php/adminUpdatePlayer.php", {
        method: "POST",
        body: datos
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            cerrarEdicionJugador();
            tablaAdminJugadores();
        } else {
            alert("Error al actualizar el jugador");
        }
    });
}

function filtrarJugadoresAdmin() {
    var texto = document.getElementById("buscadorJugador").value.toLowerCase();
    var filas = document.querySelectorAll("#contenido table tr");

    for (var i = 1; i < filas.length; i++) {
        var nickname = filas[i].cells[0].textContent.toLowerCase();
        filas[i].style.display = nickname.includes(texto) ? "" : "none";
    }
}

function showBanReason(boton) {
    filaSeleccionadaBan = boton.parentElement.parentElement;
    var username = filaSeleccionadaBan.cells[0].textContent;

    var input = document.getElementById('banToolInput');
    input.value = "";
    input.placeholder = "Motivo para banear a " + username;

    input.hidden = false;
    document.getElementById('banToolButton').hidden = false;
    document.getElementById('banToolCancel').hidden = false;
    input.focus();
}

function hideBanReason() {
    filaSeleccionadaBan = null;
    document.getElementById('banToolInput').hidden = true;
    document.getElementById('banToolButton').hidden = true;
    document.getElementById('banToolCancel').hidden = true;
}

function banearJugador() {
    if (!filaSeleccionadaBan) return;

    var username = filaSeleccionadaBan.cells[0].textContent;
    var motivo = document.getElementById('banToolInput').value.trim();

    if (!confirm("¿Seguro que quieres BANEAR PERMANENTEMENTE a " + username + "?" + "\n\n" + "Motivo del baneo : " + motivo)) {
        return;
    }

    var datos = new FormData();
    datos.append("username", username);
    datos.append("motivo", motivo);

    fetch("php/adminBanPlayer.php", {
        method: "POST",
        body: datos
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            filaSeleccionadaBan.remove();
            hideBanReason();
        } else {
            alert("Error al banear al jugador");
        }
    });
}

function GiveUp() {
    if (!confirm("¿Estás seguro de que quieres rendirte? Perderás la partida, perderás XP y no recibirás monedas.")) {
        return;
    }

    xpPartida = -10;
    monedasPartida = 0;
    hangmanFail = 6;

    desactivarTeclado();
    document.getElementById("solveButton").disabled = true;

    document.getElementById("hangman").src = "images/hangman6.png";
    document.getElementById("palabra").textContent = palabraSecreta.split("").join(" ");

    var modalTitulo = document.getElementById("modalTitulo");
    modalTitulo.textContent = "¡CASO CEDIDO!";
    modalTitulo.style.color = "#d93883";

    document.getElementById("modalPalabra").textContent = "La palabra era: " + palabraSecreta;
    document.getElementById("modalFallos").textContent = "Te has rendido";
    document.getElementById("modalRecompensa").textContent = "Recompensa: 0 monedas | " + xpPartida + " XP";

    guardarEstadisticas(false);
    document.getElementById("modalOverlay").style.display = "flex";
}

function cargarCategoriasYPalabras() {
    fetch("php/getWordsAndCategories.php")
        .then(res => res.json())
        .then(data => {
            var select = document.getElementById("selectCategoriaPalabra");
            select.innerHTML = "";
            data.categorias.forEach(cat => {
                var opt = document.createElement("option");
                opt.value = cat.id;
                opt.textContent = cat.nombre;
                select.appendChild(opt);
            });

            var contenido = document.getElementById("contenido");
            contenido.innerHTML = "";
            var tabla = document.createElement("table");
            tabla.setAttribute("border", "1");
            tabla.setAttribute("cellpadding", "5");

            tabla.innerHTML = "<tr><th>PALABRA</th><th>CATEGORÍA</th><th>ACCIÓN</th></tr>";

            data.palabras.forEach(item => {
                var fila = document.createElement("tr");
                fila.innerHTML = `
                    <td>${item.palabra}</td>
                    <td>${item.categoria || "SIN CATEGORÍA"}</td>
                    <td>
                        <button onclick="eliminarPalabra(${item.id})" 
                                style="background:#d93848; color:#fff; border:2px solid #2b2b2b; border-radius:6px; padding:4px 10px; font-weight:bold; cursor:pointer;">
                            BORRAR
                        </button>
                    </td>
                `;
                tabla.appendChild(fila);
            });

            contenido.appendChild(tabla);
        });
}

function crearCategoria() {
    var nombre = document.getElementById("nuevaCategoriaInput").value.trim();
    if (!nombre) return;

    var datos = new FormData();
    datos.append("accion", "addCategory");
    datos.append("nombre", nombre);

    fetch("php/adminManageWords.php", { method: "POST", body: datos })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                document.getElementById("nuevaCategoriaInput").value = "";
                cargarCategoriasYPalabras();
            } else {
                alert("Esa categoría ya existe o hubo un error.");
            }
        });
}

function crearPalabra() {
    var palabra = document.getElementById("nuevaPalabraInput").value.trim();
    var categoriaId = document.getElementById("selectCategoriaPalabra").value;
    if (!palabra) return;

    var datos = new FormData();
    datos.append("accion", "addWord");
    datos.append("palabra", palabra);
    datos.append("categoria_id", categoriaId);

    fetch("php/adminManageWords.php", { method: "POST", body: datos })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                document.getElementById("nuevaPalabraInput").value = "";
                cargarCategoriasYPalabras();
            } else {
                alert("Error al añadir la palabra.");
            }
        });
}

function eliminarPalabra(id) {
    if (!confirm("¿Eliminar esta palabra?")) return;

    var datos = new FormData();
    datos.append("accion", "deleteWord");
    datos.append("id", id);

    fetch("php/adminManageWords.php", { method: "POST", body: datos })
        .then(res => res.json())
        .then(data => {
            if (data.success) cargarCategoriasYPalabras();
        });
}

function cargarPaseBatalla() {
    var userId = sessionStorage.getItem("userId");

    fetch("php/getUserStats.php?id=" + userId)
        .then(res => res.json())
        .then(datos => {
            if (!datos || datos.length === 0) return;

            paseDatosUsuario = datos[0];
            paseDatosUsuario.id = userId;
            renderizarPaseLineal();
        })
        .catch(err => console.log("Error al cargar el pase:", err));
}

function obtenerCanjeadosPase(userId) {
    var guardado = localStorage.getItem("paseLineal_canjeados_" + userId);
    return guardado ? JSON.parse(guardado) : [];
}

function guardarCanjeadosPase(userId, lista) {
    localStorage.setItem("paseLineal_canjeados_" + userId, JSON.stringify(lista));
}

function renderizarPaseLineal() {
    var userId = paseDatosUsuario.id;
    var nivel = parseInt(paseDatosUsuario.nivel);
    var xpTotal = parseInt(paseDatosUsuario.xp_total);
    var xpActual = xpTotal % 100;

    var tokensTotales = Math.min(nivel, 100);
    var canjeados = obtenerCanjeadosPase(userId);
    var tokensDisponibles = Math.max(0, tokensTotales - canjeados.length);

    document.getElementById("paseUsername").textContent = paseDatosUsuario.username;
    document.getElementById("paseNivelActual").textContent = nivel;
    document.getElementById("paseTokensDisponibles").textContent = tokensDisponibles;
    document.getElementById("paseMonedas").textContent = paseDatosUsuario.monedas;
    document.getElementById("paseBarraProgreso").style.width = xpActual + "%";
    document.getElementById("paseTextoXp").textContent = (nivel >= 100)
        ? "NIVEL MÁXIMO DEL PASE ALCANZADO (100 / 100 TOKENS)"
        : xpActual + " / 100 XP para el siguiente Token";

    var info = "Recompensas canjeadas: " + canjeados.length + " / 100 (Tokens obtenidos: " + tokensTotales + " / 100)";
    if (nivel > 100) {
        info += " · ¡Sigues subiendo de nivel!";
    }
    document.getElementById("paseDesbloqueadosInfo").textContent = info;

    var track = document.getElementById("paseTrack");
    track.innerHTML = "";

    for (var i = 1; i <= 100; i++) {
        var recompensa = obtenerRecompensaNivel(i);
        var yaCanjeado = canjeados.includes(i);
        var esElSiguienteEnOrden = (i === 1) || canjeados.includes(i - 1);
        var puedeCanjear = !yaCanjeado && esElSiguienteEnOrden && tokensDisponibles > 0;
        var esActual = (nivel === i) || (nivel > 100 && i === 100);

        var textoEstado = "BLOQUEADO";
        if (yaCanjeado) {
            textoEstado = "✔ DESBLOQUEADO";
        } else if (puedeCanjear) {
            textoEstado = "CANJEAR (1 🎟️)";
        } else if (esElSiguienteEnOrden && tokensDisponibles === 0) {
            textoEstado = "SIN TOKENS";
        } else {
            textoEstado = "REQUIERE NIVEL " + (i - 1);
        }

        var card = document.createElement("div");
        card.className = "paseCard " +
            (yaCanjeado ? "desbloqueado" : puedeCanjear ? "canjeable" : "bloqueado") +
            (esActual ? " nivelActual" : "");

        if (esActual) card.id = "cardNivelActual";

        card.innerHTML = `
            <div class="paseCardNivel">NIVEL ${i}</div>
            <div class="paseCardIcono">${recompensa.icono}</div>
            <div class="paseCardTipo">${recompensa.tipo}</div>
            <div class="paseCardNombre">${recompensa.nombre}</div>
            <div class="paseCardEstado">${textoEstado}</div>
        `;

        if (puedeCanjear) {
            card.setAttribute("onclick", "canjearNivelPase(" + i + ")");
        }

        track.appendChild(card);
    }
}

function canjearNivelPase(nivelRecompensa) {
    var userId = paseDatosUsuario.id;
    var nivel = parseInt(paseDatosUsuario.nivel);
    var tokensTotales = Math.min(nivel, 100);
    var canjeados = obtenerCanjeadosPase(userId);
    var tokensDisponibles = tokensTotales - canjeados.length;

    var esElSiguienteEnOrden = (nivelRecompensa === 1) || canjeados.includes(nivelRecompensa - 1);
    if (!esElSiguienteEnOrden) {
        alert("Debes desbloquear primero el nivel " + (nivelRecompensa - 1) + ".");
        return;
    }

    if (tokensDisponibles <= 0) {
        alert("No tienes Tokens disponibles. ¡Sube de nivel para ganar más!");
        return;
    }

    if (canjeados.includes(nivelRecompensa)) return;

    var recompensa = obtenerRecompensaNivel(nivelRecompensa);
    canjeados.push(nivelRecompensa);
    guardarCanjeadosPase(userId, canjeados);

    if (recompensa.monedas > 0) {
        paseDatosUsuario.monedas = parseInt(paseDatosUsuario.monedas) + recompensa.monedas;

        var datos = new FormData();
        datos.append("id", userId);
        datos.append("monedas", recompensa.monedas);

        fetch("php/addPaseCoins.php", {
            method: "POST",
            body: datos
        });
    }

    renderizarPaseLineal();
}

function obtenerRecompensaNivel(nivel) {
    var titulos = {
        5: "PASANTE NOVATO",
        15: "DEFENSOR DE OFICIO",
        25: "LETRADO ASTUTO",
        35: "FISCAL DE HIERRO",
        45: "MAESTRO DEL ESTRADO",
        55: "AZOTE DEL JURADO",
        65: "JUEZ IMPLACABLE",
        75: "MAGISTRADO SUPREMO",
        85: "LEYENDA DEL TRIBUNAL",
        95: "SEÑOR DE LA CORTE"
    };

    var aspectos = {
        10: "CURSOR: TIZA BLANCA",
        20: "TEMA: AZUL NÓRDICO",
        30: "CURSOR: TIZA DORADA",
        40: "CURSOR: MAZO DE JUEZ",
        50: "TEMA: MODO NOCTURNO",
        60: "AHORCADO: TIZA NEÓN",
        70: "CURSOR: PLUMA ESTILOGRÁFICA",
        80: "AHORCADO: TINTA CARMESÍ",
        90: "TEMA: DORADO IMPERIAL",
        100: "AHORCADO: TRAZO DORADO + 1000 MONEDAS"
    };

    if (aspectos[nivel]) {
        return {
            icono: nivel === 100 ? "👑" : "🎨",
            tipo: nivel === 100 ? "RECOMPENSA FINAL" : "ASPECTO",
            nombre: aspectos[nivel],
            monedas: nivel === 100 ? 1000 : 0
        };
    }

    if (titulos[nivel]) {
        return {
            icono: "⚖️",
            tipo: "TÍTULO",
            nombre: titulos[nivel],
            monedas: 0
        };
    }

    var cantidadMonedas = (nivel % 2 === 0) ? 40 : 20;
    if (nivel >= 50) cantidadMonedas += 20;

    return {
        icono: "🪙",
        tipo: "MONEDAS",
        nombre: "+" + cantidadMonedas + " MONEDAS",
        monedas: cantidadMonedas
    };
}

function irANivelActual() {
    var cardActual = document.getElementById("cardNivelActual");
    if (cardActual) {
        cardActual.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
}

function tieneItemEnBoletin(tipo, valor) {
    return inventarioBoletinCache.some(item => item.tipo === tipo && item.valor === valor);
}

function skinEstaDesbloqueada(userId, valorSkin) {
    if (!valorSkin || valorSkin === "default") return true;

    if (
        tieneItemEnBoletin("mouse_skin", valorSkin) ||
        tieneItemEnBoletin("hangman_skin", valorSkin) ||
        tieneItemEnBoletin("color_skin", valorSkin)
    ) {
        return true;
    }

    if (esItemGachaExclusivo("mouse_skin", valorSkin) || esItemGachaExclusivo("color_skin", valorSkin)) {
        return false;
    }

    var req = REQUISITOS_PASE_SKINS[valorSkin];
    if (!req) return false;
    var canjeados = obtenerCanjeadosPase(userId);
    return canjeados.includes(req.nivel);
}

function tituloEstaDesbloqueado(userId, titulo) {
    var limpio = normalizarTitulo(titulo);
    if (!limpio || limpio === "NOVATO") return true;

    if (tieneItemEnBoletin("titulo", limpio)) {
        return true;
    }

    if (esItemGachaExclusivo("titulo", limpio)) {
        return false;
    }

    var nivelReq = REQUISITOS_PASE_TITULOS[limpio];
    if (!nivelReq) return false;
    return obtenerCanjeadosPase(userId).includes(nivelReq);
}

function aplicarEstadoSelectTitulos(userId, tituloActual) {
    var select = document.getElementById("select_titulo_skin");
    if (!select) return;

    var tituloLimpio = normalizarTitulo(tituloActual);

    Array.from(select.options).forEach(opt => {
        var val = opt.value;
        var desbloqueado = tituloEstaDesbloqueado(userId, val);

        opt.disabled = !desbloqueado;

        if (val === "NOVATO") return;

        if (esItemGachaExclusivo("titulo", val)) {
            opt.textContent = desbloqueado ? obtenerNombreGacha("titulo", val) : "???";
        } else {
            var nivel = REQUISITOS_PASE_TITULOS[val];
            opt.textContent = desbloqueado ? val : `🔒 ${val} (Pase Nv. ${nivel})`;
        }
    });

    select.value = tituloLimpio;
}

function equiparTitulo(titulo) {
    var userId = sessionStorage.getItem("userId");
    if (!userId) {
        alert("No se ha encontrado userId en la sesión.");
        return;
    }

    var tituloLimpio = normalizarTitulo(titulo);

    if (!tituloEstaDesbloqueado(userId, tituloLimpio)) {
        if (esItemGachaExclusivo("titulo", tituloLimpio)) {
            alert("Consigue este título abriendo Boletines del Estado.");
        } else {
            alert("Desbloquea este título en el Nivel " + REQUISITOS_PASE_TITULOS[tituloLimpio] + " del Pase de Batalla.");
        }
        cargarTitulosPerfil();
        return;
    }

    localStorage.setItem("tituloSkin_" + userId, tituloLimpio);
    aplicarEstadoSelectTitulos(userId, tituloLimpio);

    var datos = new FormData();
    datos.append("id", userId);
    datos.append("titulo_skin", tituloLimpio);

    fetch("php/updatePlayerTitle.php", {
        method: "POST",
        body: datos
    })
    .then(res => res.text())
    .then(texto => {
        try {
            var data = JSON.parse(texto);
            if (!data.success) {
                console.log("Error al guardar título en BD:", data);
            }
        } catch (e) {
            console.log("Respuesta no JSON de updatePlayerTitle.php:", texto);
        }
    })
    .catch(err => console.log("Error fetch updatePlayerTitle:", err));
}

function cargarTitulosPerfil() {
    var userId = sessionStorage.getItem("userId");
    var select = document.getElementById("select_titulo_skin");
    if (!userId || !select) return;

    fetch("php/getInventarioJugador.php?id=" + userId)
        .then(res => res.json())
        .then(items => {
            inventarioBoletinCache = Array.isArray(items) ? items : [];

            var tituloLocal = normalizarTitulo(localStorage.getItem("tituloSkin_" + userId));
            if (!tituloEstaDesbloqueado(userId, tituloLocal)) {
                tituloLocal = "NOVATO";
            }
            localStorage.setItem("tituloSkin_" + userId, tituloLocal);
            aplicarEstadoSelectTitulos(userId, tituloLocal);

            return fetch("php/getPlayerTitle.php?id=" + userId);
        })
        .then(res => res.json())
        .then(data => {
            var tituloBD = normalizarTitulo(data && data.titulo_skin);
            if (!tituloEstaDesbloqueado(userId, tituloBD)) {
                tituloBD = "NOVATO";
            }
            localStorage.setItem("tituloSkin_" + userId, tituloBD);
            aplicarEstadoSelectTitulos(userId, tituloBD);
        })
        .catch(err => console.log("Error fetch getPlayerTitle:", err));
}

function cambiarSkinCursor(nuevaSkin) {
    equiparSkin("mouse_skin", nuevaSkin);
}

function cargarConsumibles() {
    var userId = sessionStorage.getItem("userId");
    if (!userId) return;

    fetch("php/getInventarioJugador.php?id=" + userId)
        .then(res => res.json())
        .then(items => {
            inventarioBoletinCache = Array.isArray(items) ? items : [];
            actualizarEstadoDesbloqueoSkins(userId);
            return fetch("php/getPlayerSkins.php?id=" + userId);
        })
        .then(res => res.json())
        .then(skins => {
            if (!skins) return;

            var mouseValida = skinEstaDesbloqueada(userId, skins.mouse_skin) ? skins.mouse_skin : "default";
            var hangmanValida = skinEstaDesbloqueada(userId, skins.hangman_skin) ? skins.hangman_skin : "default";
            var colorValida = skinEstaDesbloqueada(userId, skins.color_skin) ? skins.color_skin : "default";

            localStorage.setItem("cursorSkin_" + userId, mouseValida);
            localStorage.setItem("hangmanSkin_" + userId, hangmanValida);
            localStorage.setItem("colorSkin_" + userId, colorValida);

            aplicarTodasLasSkins();
            marcarBotonesActivos({
                mouse_skin: mouseValida,
                hangman_skin: hangmanValida,
                color_skin: colorValida
            });
        })
        .catch(err => console.log("Error al cargar consumibles:", err));
}

function actualizarEstadoDesbloqueoSkins(userId) {
    var mapaSelects = [
        { el: document.getElementById("select_mouse_skin"), tipo: "mouse_skin" },
        { el: document.getElementById("select_hangman_skin"), tipo: "hangman_skin" },
        { el: document.getElementById("select_color_skin"), tipo: "color_skin" }
    ];

    mapaSelects.forEach(entry => {
        var select = entry.el;
        if (!select) return;

        Array.from(select.options).forEach(opt => {
            var val = opt.value;
            if (val === "default") {
                opt.disabled = false;
                return;
            }

            var desbloqueado = skinEstaDesbloqueada(userId, val);
            opt.disabled = !desbloqueado;

            if (esItemGachaExclusivo(entry.tipo, val)) {
                opt.textContent = desbloqueado ? obtenerNombreGacha(entry.tipo, val) : "???";
                return;
            }

            var req = REQUISITOS_PASE_SKINS[val];
            if (!req) return;

            opt.textContent = desbloqueado ? req.nombre : `🔒 ${req.nombre} (Pase Nv. ${req.nivel})`;
        });
    });
}

function equiparSkin(columna, valor) {
    var userId = sessionStorage.getItem("userId");
    if (!userId) return;

    if (!skinEstaDesbloqueada(userId, valor)) {
        if (esItemGachaExclusivo(columna, valor)) {
            alert("Consigue este aspecto abriendo Boletines del Estado.");
        } else {
            var req = REQUISITOS_PASE_SKINS[valor];
            alert("Debes desbloquear este aspecto en el Nivel " + req.nivel + " del Pase de Batalla.");
        }
        cargarConsumibles();
        return;
    }

    if (columna === "mouse_skin") localStorage.setItem("cursorSkin_" + userId, valor);
    if (columna === "hangman_skin") localStorage.setItem("hangmanSkin_" + userId, valor);
    if (columna === "color_skin") localStorage.setItem("colorSkin_" + userId, valor);

    aplicarTodasLasSkins();

    marcarBotonesActivos({
        mouse_skin: localStorage.getItem("cursorSkin_" + userId) || "default",
        hangman_skin: localStorage.getItem("hangmanSkin_" + userId) || "default",
        color_skin: localStorage.getItem("colorSkin_" + userId) || "default"
    });

    var datos = new FormData();
    datos.append("id", userId);
    datos.append("columna", columna);
    datos.append("valor", valor);

    fetch("php/updatePlayerSkins.php", {
        method: "POST",
        body: datos
    });
}

function marcarBotonesActivos(skins) {
    var mapaSelects = {
        "select_mouse_skin": skins.mouse_skin || "default",
        "select_hangman_skin": skins.hangman_skin || "default",
        "select_color_skin": skins.color_skin || "default"
    };

    for (var idSelect in mapaSelects) {
        var select = document.getElementById(idSelect);
        if (select) {
            select.value = mapaSelects[idSelect];
        }
    }
}

function aplicarTodasLasSkins() {
    var userId = sessionStorage.getItem("userId");
    if (!userId) return;

    var mouse = localStorage.getItem("cursorSkin_" + userId);
    document.body.classList.remove(
        "cursor-tiza", "cursor-mazo", "cursor-dorada", "cursor-pluma",
        "cursor-esmeralda", "cursor-rubi", "cursor-sombra"
    );
    if (mouse && mouse !== "default" && skinEstaDesbloqueada(userId, mouse)) {
        document.body.classList.add(mouse);
    }

    var color = localStorage.getItem("colorSkin_" + userId);
    document.body.classList.remove(
        "tema-nordico", "tema-nocturno", "tema-imperial",
        "tema-esmeralda", "tema-carmin", "tema-medianoche"
    );
    if (color && color !== "default" && skinEstaDesbloqueada(userId, color)) {
        document.body.classList.add(color);
    }

    var hangmanImg = document.getElementById("hangman");
    var hangmanSkin = localStorage.getItem("hangmanSkin_" + userId);
    if (hangmanImg) {
        hangmanImg.classList.remove("hangman-neon", "hangman-dorado", "hangman-rojo");
        if (hangmanSkin && hangmanSkin !== "default" && skinEstaDesbloqueada(userId, hangmanSkin)) {
            hangmanImg.classList.add(hangmanSkin);
        }
    }
}

document.addEventListener("DOMContentLoaded", aplicarTodasLasSkins);

function renderizarInventarioBoletin(items) {
    var inv = document.getElementById("inventarioBoletin");
    if (!inv) return;

    var coloresRareza = {
        COMUN: "#64748b",
        RARO: "#2563eb",
        EPICO: "#8731f1",
        LEGENDARIO: "#d97706"
    };

    inv.innerHTML = "";
    if (!items || items.length === 0) {
        inv.innerHTML = `<p style="opacity:0.8;">Todavía no has conseguido objetos permanentes en boletines.</p>`;
        return;
    }

    items.forEach(function(item) {
        var color = coloresRareza[item.rareza] || "#2b2b2b";
        var badge = document.createElement("div");
        badge.className = "badgeObjetoObtenido";
        badge.textContent = `[${item.rareza}] ${item.nombre}`;
        badge.style.color = color;
        inv.appendChild(badge);
    });
}

function cargarBoletines() {
    var userId = sessionStorage.getItem("userId");
    if (!userId) return;

    fetch("php/getUserStats.php?id=" + userId)
        .then(res => res.json())
        .then(datos => {
            if (datos && datos.length > 0 && document.getElementById("boletinMonedas")) {
                document.getElementById("boletinMonedas").textContent = datos[0].monedas;
            }
        })
        .catch(() => {});

    fetch("php/getInventarioJugador.php?id=" + userId)
        .then(res => res.json())
        .then(items => {
            inventarioBoletinCache = Array.isArray(items) ? items : [];
            renderizarInventarioBoletin(inventarioBoletinCache);
        })
        .catch(() => {});
}

function elegirElementoAleatorio(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
}

function sortearPremioCaja(tipoCaja) {
    var pool = POOLS_CAJAS[tipoCaja] || POOLS_CAJAS.titulos;
    var roll = Math.random() * 100;

    if (roll < 42) {
        var bote = elegirElementoAleatorio(pool.monedas);
        return {
            tipo: "monedas",
            valor: "monedas",
            nombre: bote.nombre,
            rareza: bote.rareza,
            monedasExtra: bote.monedas
        };
    }

    if (roll < 82) {
        var grupoBajo = (Math.random() < 0.6) ? pool.comun : pool.raro;
        return Object.assign({ monedasExtra: 0 }, elegirElementoAleatorio(grupoBajo));
    }

    if (roll < 95) {
        return Object.assign({ monedasExtra: 0 }, elegirElementoAleatorio(pool.epico));
    }

    return Object.assign({ monedasExtra: 0 }, elegirElementoAleatorio(pool.legendario));
}

function bloquearCajasBoletin(bloqueado) {
    var botones = document.querySelectorAll("#boletinesCajasGrid .btnAbrirCaja, #boletinesCajasGrid .cajaBoletinCard");
    botones.forEach(function(el) {
        if (el.tagName === "BUTTON") {
            el.disabled = bloqueado;
        } else {
            el.style.pointerEvents = bloqueado ? "none" : "auto";
            el.style.opacity = bloqueado ? "0.75" : "1";
        }
    });
}

function abrirCajaTipo(tipoCaja) {
    var userId = sessionStorage.getItem("userId");
    var resDiv = document.getElementById("resultadoBoletin");
    if (!userId || !resDiv) return;

    bloquearCajasBoletin(true);
    resDiv.innerHTML = `<p style="font-weight:bold;">📜 Publicando boletín oficial...</p>`;

    var premioLocal = sortearPremioCaja(tipoCaja);
    var yaLoTeniaLocal = premioLocal.tipo !== "monedas" && tieneItemEnBoletin(premioLocal.tipo, premioLocal.valor);

    var datos = new FormData();
    datos.append("id", userId);
    datos.append("tipo_caja", tipoCaja);
    datos.append("premio_tipo", premioLocal.tipo);
    datos.append("premio_valor", premioLocal.valor);
    datos.append("premio_nombre", premioLocal.nombre);
    datos.append("premio_rareza", premioLocal.rareza);
    datos.append("premio_monedas", premioLocal.monedasExtra || 0);
    datos.append("duplicado", yaLoTeniaLocal ? 1 : 0);

    fetch("php/abrirBoletin.php", {
        method: "POST",
        body: datos
    })
    .then(res => res.json())
    .then(data => {
        bloquearCajasBoletin(false);

        if (!data.success) {
            resDiv.innerHTML = `<p style="color:#d93848; font-weight:bold;">${data.error}</p>`;
            return;
        }

        if (document.getElementById("boletinMonedas")) {
            document.getElementById("boletinMonedas").textContent = data.monedas;
        }

        var premioFinal = data.premio || premioLocal;
        var esDuplicado = Boolean(data.duplicado);

        var coloresRareza = {
            COMUN: "#64748b",
            RARO: "#2563eb",
            EPICO: "#8731f1",
            LEGENDARIO: "#d97706"
        };
        var color = coloresRareza[premioFinal.rareza] || "#2b2b2b";

        var extraTexto = "";
        if (premioFinal.tipo === "monedas") {
            extraTexto = `<div style="margin-top:6px; font-size:0.95rem; color:#16a34a; font-weight:bold;">Has recibido +${premioFinal.monedas} monedas</div>`;
        } else if (esDuplicado) {
            extraTexto = `<div style="margin-top:6px; font-size:0.95rem; color:#16a34a; font-weight:bold;">Ya lo tenías: +40 monedas de compensación</div>`;
        }

        resDiv.innerHTML = `
            <div style="background:#fffef7; border:3px solid ${color}; border-radius:14px; padding:14px; box-shadow:4px 4px 0px ${color};">
                <div style="font-size:0.85rem; font-weight:bold; color:${color};">${premioFinal.rareza}</div>
                <div style="font-size:1.25rem; font-weight:bold; color:#2b2b2b; margin-top:4px;">${premioFinal.nombre}</div>
                ${extraTexto}
            </div>
        `;

        if (premioFinal.tipo !== "monedas" && !esDuplicado) {
            inventarioBoletinCache.unshift({
                tipo: premioFinal.tipo,
                valor: premioFinal.valor,
                nombre: premioFinal.nombre,
                rareza: premioFinal.rareza
            });
            renderizarInventarioBoletin(inventarioBoletinCache);
        }
    })
    .catch(err => {
        bloquearCajasBoletin(false);
        console.log("Error al abrir boletín:", err);
    });
}

function abrirBoletinGacha() {
    abrirCajaTipo("titulos");
}

function registrarJugador(username, pass) {
    var datos = new FormData();
    datos.append("username", username);
    datos.append("pass", pass);

    return fetch("php/register.php", {
        method: "POST",
        body: datos
    }).then(function(res) {
        return res.json();
    });
}

function registerPlayer() {
    var username = document.getElementById("regUser").value.trim();
    var pass = document.getElementById("regPass").value;
    var passConfirm = document.getElementById("regPassConfirm").value;
    var msgEl = document.getElementById("registerMsg");

    if (!username || !pass || !passConfirm) {
        msgEl.style.color = "#d93848";
        msgEl.textContent = "Completa todos los campos.";
        return;
    }

    if (pass !== passConfirm) {
        msgEl.style.color = "#d93848";
        msgEl.textContent = "Las contraseñas no coinciden.";
        return;
    }

    var datos = new FormData();
    datos.append("username", username);
    datos.append("pass", pass);

    fetch("php/register.php", {
        method: "POST",
        body: datos
    })
    .then(function(res) {
        return res.json();
    })
    .then(function(data) {
        if (data.success) {
            msgEl.style.color = "#16a34a";
            msgEl.textContent = "Cuenta creada. Redirigiendo...";
            setTimeout(function() {
                window.location.href = "index.html";
            }, 900);
        } else {
            msgEl.style.color = "#d93848";
            msgEl.textContent = data.error || "Error al crear la cuenta.";
        }
    })
    .catch(function() {
        msgEl.style.color = "#d93848";
        msgEl.textContent = "Error de conexión con el servidor.";
    });
}

function animarTitulosCaida() {
    var titulos = document.getElementsByClassName("defaultTitle");

    for (var i = 0; i < titulos.length; i++) {
        var texto = titulos[i].textContent;
        titulos[i].innerHTML = "";

        for (var j = 0; j < texto.length; j++) {
            var letra = texto[j];

            if (letra == " ") {
                titulos[i].innerHTML += "&nbsp;";
            } else {
                var span = document.createElement("span");
                span.className = "letra-caida";
                span.textContent = letra;
                span.style.setProperty("--indice", j);
                titulos[i].appendChild(span);
            }
        }
    }
}

document.addEventListener("DOMContentLoaded", animarTitulosCaida);