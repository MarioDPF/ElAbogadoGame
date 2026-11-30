<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$id = $_GET["id"];

$stmt = $conexion->prepare("SELECT username, nivel, monedas, xp_total, partidas_jugadas, partidas_ganadas, racha_actual, mejor_racha, created_at FROM player WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$resultado = $stmt->get_result();

$usuarios = [];
while ($usuario = $resultado->fetch_assoc()) {
    $usuarios[] = $usuario;
}

header('Content-Type: application/json');
echo json_encode($usuarios);
$conexion->close();
?>