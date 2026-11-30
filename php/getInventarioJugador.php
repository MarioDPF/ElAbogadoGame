<?php
header('Content-Type: application/json; charset=utf-8');

$conexion = new mysqli("localhost", "root", "", "ahorcado");
if ($conexion->connect_error) { echo json_encode([]); exit; }$conexion->set_charset("utf8mb4");

$id = isset($_GET['id']) ? intval($_GET['id']) : 0;
if ($id <= 0) {
    echo json_encode([]);
    exit;
}

$stmt =$conexion->prepare("SELECT tipo, valor, nombre, rareza, fecha_obtenido FROM inventario_jugador WHERE player_id = ? ORDER BY id DESC");
$stmt->bind_param("i", $id);$stmt->execute();
$res =$stmt->get_result();

$items = [];
while ($row =$res->fetch_assoc()) {
    $items[] =$row;
}

echo json_encode($items);

$stmt->close();$conexion->close();
?>