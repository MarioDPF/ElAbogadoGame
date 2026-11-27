<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$user = $_POST["loginUser"];
$pass = $_POST["loginPass"];

$stmt = $conexion->prepare("SELECT id FROM player WHERE username = ? AND pass = ?");
$stmt->bind_param("ss", $user, $pass);
$stmt->execute();
$resultado = $stmt->get_result();

header('Content-Type: application/json');

if ($resultado->num_rows > 0) {
    $usuario = $resultado->fetch_assoc();
    echo json_encode(["success" => true, "id" => (int) $usuario["id"]]);
} else {
    echo json_encode(["success" => false]);
}

$conexion->close();
?>
