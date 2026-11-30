<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$cats = [];
$resCats = $conexion->query("SELECT id, nombre FROM categorias ORDER BY nombre ASC");
while ($row = $resCats->fetch_assoc()) {
    $cats[] = $row;
}

$palabras = [];
$resPal = $conexion->query("SELECT p.id, p.palabra, c.nombre AS categoria 
                            FROM palabras p 
                            LEFT JOIN categorias c ON p.categoria_id = c.id 
                            ORDER BY c.nombre ASC, p.palabra ASC");
while ($row = $resPal->fetch_assoc()) {
    $palabras[] = $row;
}

header('Content-Type: application/json');
echo json_encode(["categorias" => $cats, "palabras" => $palabras]);
$conexion->close();
?>