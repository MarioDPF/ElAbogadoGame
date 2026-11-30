<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");
$id = (int)$_GET["id"];

$stmt = $conexion->prepare("SELECT mouse_skin, hangman_skin, color_skin FROM player WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$resultado = $stmt->get_result()->fetch_assoc();

header('Content-Type: application/json');
echo json_encode($resultado);
$conexion->close();
?>