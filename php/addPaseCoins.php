<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$id = (int)$_POST["id"];
$monedas = (int)$_POST["monedas"];

$stmt = $conexion->prepare("UPDATE player SET monedas = monedas + ? WHERE id = ?");
$stmt->bind_param("ii", $monedas, $id);
$ok = $stmt->execute();

header('Content-Type: application/json');
echo json_encode(["success" => $ok]);
$conexion->close();
?>