<?php
$conexion = mysqli_connect("localhost", "root", "", "ahorcado");

$usernameOriginal = $_POST['usernameOriginal'];
$columna = $_POST['columna'];
$nuevoValor = $_POST['nuevoValor'];

// Lista blanca de columnas permitidas para evitar errores SQL
$permitidas = ["username", "nivel", "monedas", "xp_total", "partidas_jugadas", "partidas_ganadas"];

if (in_array($columna, $permitidas)) {
    // Si es texto (username) lleva comillas; si es número no
    if ($columna == "username") {
        $sql = "UPDATE player SET username = '$nuevoValor' WHERE username = '$usernameOriginal'";
    } else {
        $sql = "UPDATE player SET $columna = $nuevoValor WHERE username = '$usernameOriginal'";
    }
    mysqli_query($conexion, $sql);
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false]);
}
?>