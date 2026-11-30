<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$id = $_GET["id"];

$stmt = $conexion->prepare("SELECT palabra, resultado, fallos, xp_ganada, monedas_ganadas, fecha FROM partidas WHERE player_id = ? ORDER BY fecha DESC");
$stmt->bind_param("i", $id);
$stmt->execute();
$resultado = $stmt->get_result();

$partidas = [];
while ($partida = $resultado->fetch_assoc()) {
    $partidas[] = $partida;
}

header('Content-Type: application/json');
echo json_encode($partidas);
$conexion->close();
?>