<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");
$accion = $_POST["accion"];

if ($accion === "addCategory") {
    $nombre = strtoupper(trim($_POST["nombre"]));
    $stmt = $conexion->prepare("INSERT INTO categorias (nombre) VALUES (?)");
    $stmt->bind_param("s", $nombre);
    $ok = $stmt->execute();
} elseif ($accion === "addWord") {
    $palabra = strtoupper(trim($_POST["palabra"]));
    $catId = (int)$_POST["categoria_id"];
    $stmt = $conexion->prepare("INSERT INTO palabras (palabra, categoria_id) VALUES (?, ?)");
    $stmt->bind_param("si", $palabra, $catId);
    $ok = $stmt->execute();
} elseif ($accion === "deleteWord") {
    $id = (int)$_POST["id"];
    $stmt = $conexion->prepare("DELETE FROM palabras WHERE id = ?");
    $stmt->bind_param("i", $id);
    $ok = $stmt->execute();
}

header('Content-Type: application/json');
echo json_encode(["success" => $ok ?? false]);
$conexion->close();
?>