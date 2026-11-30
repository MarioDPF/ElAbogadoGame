<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$orden = $_GET['orden'];

$resultado = $conexion->query("SELECT username, titulo_skin, nivel, monedas, xp_total, partidas_jugadas, partidas_ganadas, racha_actual, mejor_racha FROM player ORDER BY $orden DESC");

$usuarios = [];
while ($usuario = $resultado->fetch_assoc()) {
    $usuarios[] = $usuario;
}

header('Content-Type: application/json');
echo json_encode($usuarios);
$conexion->close();
?>