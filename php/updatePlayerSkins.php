<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$id = (int)$_POST["id"];
$columna = $_POST["columna"];
$valor = $_POST["valor"];

$permitidas = ["mouse_skin", "hangman_skin", "color_skin"];
if (!in_array($columna, $permitidas)) {
    echo json_encode(["success" => false]);
    exit;
}

$stmt = $conexion->prepare("UPDATE player SET $columna = ? WHERE id = ?");
$stmt->bind_param("si", $valor, $id);
$ok = $stmt->execute();

header('Content-Type: application/json');
echo json_encode(["success" => $ok]);
$conexion->close();
?>