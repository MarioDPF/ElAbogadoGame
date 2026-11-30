<?php
header('Content-Type: application/json; charset=utf-8');

$conexion = new mysqli("localhost", "root", "", "ahorcado");
if ($conexion->connect_error) {
    echo json_encode(['success' => false]);
    exit;
}
$conexion->set_charset("utf8mb4");

$id = isset($_POST['id']) ? intval($_POST['id']) : 0;
$titulo = isset($_POST['titulo_skin']) ? trim($_POST['titulo_skin']) : 'NOVATO';

if ($id <= 0 || $titulo === '') {
    echo json_encode(['success' => false]);
    exit;
}

$stmt = $conexion->prepare("UPDATE player SET titulo_skin = ? WHERE id = ?");
$stmt->bind_param("si", $titulo, $id);
$ok = $stmt->execute();

echo json_encode(['success' => $ok]);

$stmt->close();
$conexion->close();
?>