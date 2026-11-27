var titulosCabecera = ["NICKNAME", "NIVEL", "MONEDAS", "XP TOTAL", "PARTIDAS JUGADAS", "PARTIDAS GANADAS"];

function checkLogin() {
    var loginUser = document.getElementById('loginUser').value;
    var loginPass = document.getElementById('loginPass').value;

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

function generarTeclado(){
var teclas = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

for (var i = 0; i < teclas.length; i++) {
    var tecla = document.createElement('button');
    tecla.setAttribute('onclick', 'clickTecla(this)');
    tecla.textContent = teclas[i];
    teclado.appendChild(tecla);

}
}

//POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER POR HACER 
function clickTecla(tecla) {
    tecla.disabled = true;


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