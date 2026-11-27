<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$user = $_POST["loginUser"];
$pass = $_POST["loginPass"];

$stmt = $conexion->prepare("SELECT * FROM player WHERE username = ? AND pass = ?");
$stmt->bind_param("ss", $user, $pass);
$stmt->execute();
$resultado = $stmt->get_result();

header('Content-Type: application/json');

if ($resultado->num_rows > 0) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false]);
}

$conexion->close();
?>