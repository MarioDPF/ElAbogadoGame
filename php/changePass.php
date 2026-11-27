<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$id = $_POST["id"];
$pass = $_POST["nuevaPass"];

$stmt = $conexion->prepare("UPDATE player SET pass = ? WHERE id = ?");
$stmt->bind_param("si", $pass, $id);

header('Content-Type: application/json');

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false]);
}

$conexion->close();
?>