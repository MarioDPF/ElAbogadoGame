<?php
$conexion = mysqli_connect("localhost", "root", "", "ahorcado");

$id = $_POST['id'];
$xpGanada = $_POST['xp'];
$monedasGanadas = $_POST['monedas'];
$victoria = $_POST['victoria']; // 1 si gana, 0 si pierde

// 1. Sacamos los datos actuales del jugador
$sql = "SELECT * FROM player WHERE id = $id";
$resultado = mysqli_query($conexion, $sql);
$fila = mysqli_fetch_assoc($resultado);

// 2. Calculamos los nuevos valores
$xpActual = $fila['xp_actual'] + $xpGanada;
$xpTotal = $fila['xp_total'] + $xpGanada;
$nivel = $fila['nivel'];

// Si llega a 1000 de XP actual, sube de nivel
if ($xpActual >= 1000) {
    $nivel = $nivel + 1;
    $xpActual = $xpActual - 1000;
}

$monedas = $fila['monedas'] + $monedasGanadas;
$partidasJugadas = $fila['partidas_jugadas'] + 1;

if ($victoria == 1) {
    $partidasGanadas = $fila['partidas_ganadas'] + 1;
    $rachaActual = $fila['racha_actual'] + 1;
} else {
    $partidasGanadas = $fila['partidas_ganadas'];
    $rachaActual = 0;
}

// Si la racha actual supera la mejor racha, la actualizamos
$mejorRacha = $fila['mejor_racha'];
if ($rachaActual > $mejorRacha) {
    $mejorRacha = $rachaActual;
}

// 3. Guardamos todo en la base de datos
$update = "UPDATE player SET 
    nivel = $nivel,
    xp_actual = $xpActual,
    xp_total = $xpTotal,
    monedas = $monedas,
    racha_actual = $rachaActual,
    mejor_racha = $mejorRacha,
    partidas_jugadas = $partidasJugadas,
    partidas_ganadas = $partidasGanadas
    WHERE id = $id";

mysqli_query($conexion, $update);

echo json_encode(["success" => true]);
?>