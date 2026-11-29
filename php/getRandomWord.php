<?php
$conexion = mysqli_connect("localhost", "root", "", "ahorcado");

$sql = "SELECT palabra FROM palabras ORDER BY RAND() LIMIT 1";
$resultado = mysqli_query($conexion, $sql);
$fila = mysqli_fetch_assoc($resultado);

echo json_encode($fila);
?>