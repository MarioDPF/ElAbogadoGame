    var titulosCabecera = ["NICKNAME", "NIVEL", "MONEDAS", "XP TOTAL", "PARTIDAS JUGADAS", "PARTIDAS GANADAS"];
    var hangmanStep = 1;
    var hangmanFail = 0;
    var palabraSecreta = "";
    var xpPartida = 0;
    var monedasPartida = 0;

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

    var nombresColumnasClasificacion = [
        "USERNAME",
        "NIVEL",
        "MONEDAS",
        "XP",
        "PARTIDAS JUGADAS",
        "PARTIDAS GANADAS"
    ];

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
                    var fila = document.createElement('tr');
                    tabla.appendChild(fila);

                    for (var columna in usuario) {
                        var celda = document.createElement('td');
                        celda.textContent = usuario[columna];
                        fila.appendChild(celda);
                    }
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
                    var fila = document.createElement('tr');
                    tabla.appendChild(fila);

                    for (var columna in usuario) {
                        var celda = document.createElement('td');
                        celda.textContent = usuario[columna];
                        fila.appendChild(celda);
                    }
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
                            var celda = document.createElement('td');
                            celda.textContent = usuario[columna];
                            fila.appendChild(celda);
                        }
                    });
                }
            })
            .catch(error => console.log("Error al obtener los datos:", error));
    }

    var columnasBD = ["username", "nivel", "monedas", "xp_total", "partidas_jugadas", "partidas_ganadas"];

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
            }

            datos.forEach(usuario => {
                var fila = document.createElement('tr');
                tabla.appendChild(fila);

                var indiceColumna = 0;
                for (var columna in usuario) {
                    var celda = document.createElement('td');
                    celda.textContent = usuario[columna];
                    celda.style.cursor = "pointer";

                    // Guardamos qué columna de la BD corresponde a esta celda
                    var nombreColumnaBD = columnasBD[indiceColumna];
                    celda.setAttribute("onclick", "editarCelda(this, '" + nombreColumnaBD + "')");

                    fila.appendChild(celda);
                    indiceColumna++;
                }
            });
        })
        .catch(error => console.log("Error al obtener los datos:", error));
}

function editarCelda(celda, columna) {
    // Si ya tiene un input dentro, no hacemos nada
    if (celda.querySelector("input")) return;

    var valorAnterior = celda.textContent;
    var fila = celda.parentElement;
    // La primera celda de la fila siempre tiene el username actual
    var usernameOriginal = fila.cells[0].textContent;

    var input = document.createElement("input");
    input.type = (columna === "username") ? "text" : "number";
    input.value = valorAnterior;
    input.style.width = "90px";
    input.style.textAlign = "center";
    input.style.fontFamily = "inherit";
    input.style.fontSize = "1.1rem";

    celda.textContent = "";
    celda.appendChild(input);
    input.focus();

    // Guardar al pulsar Enter
    input.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            input.blur();
        }
    });

    // Guardar al salir del input
    input.addEventListener("blur", function() {
        var nuevoValor = input.value.trim();

        // Si está vacío o no cambió, restauramos el anterior
        if (nuevoValor === "" || nuevoValor === valorAnterior) {
            celda.textContent = valorAnterior;
            return;
        }

        celda.textContent = nuevoValor;

        var datos = new FormData();
        datos.append("usernameOriginal", usernameOriginal);
        datos.append("columna", columna);
        datos.append("nuevoValor", nuevoValor);

        fetch("php/adminUpdatePlayer.php", {
            method: "POST",
            body: datos
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                // Destello verde breve para confirmar que se guardó
                celda.style.backgroundColor = "rgba(34, 197, 94, 0.35)";
                setTimeout(() => { celda.style.backgroundColor = ""; }, 600);
            } else {
                alert("Error al actualizar el dato");
                celda.textContent = valorAnterior;
            }
        });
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