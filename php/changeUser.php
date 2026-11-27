<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$id = $_POST["id"];
$newUser = $_POST["nuevaUsername"];

$stmt = $conexion->prepare("UPDATE player SET username = ? WHERE id = ?");
$stmt->bind_param("si", $newUser, $id);

header('Content-Type: application/json');

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false]);
}

$conexion->close();
?>