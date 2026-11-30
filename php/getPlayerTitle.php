<?php
header('Content-Type: application/json; charset=utf-8');

$conexion = new mysqli("localhost", "root", "", "ahorcado");
if ($conexion->connect_error) {
    echo json_encode(['titulo_skin' => 'NOVATO']);
    exit;
}
$conexion->set_charset("utf8mb4");

$id = isset($_GET['id']) ? intval($_GET['id']) : 0;
if ($id <= 0) {
    echo json_encode(['titulo_skin' => 'NOVATO']);
    exit;
}

$stmt = $conexion->prepare("SELECT titulo_skin FROM player WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$res = $stmt->get_result();

if ($row = $res->fetch_assoc()) {
    echo json_encode(['titulo_skin' => $row['titulo_skin'] ?: 'NOVATO']);
} else {
    echo json_encode(['titulo_skin' => 'NOVATO']);
}

$stmt->close();
$conexion->close();
?>