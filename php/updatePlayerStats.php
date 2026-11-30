<?php
$conexion = mysqli_connect("localhost", "root", "", "ahorcado");

$id = $_POST['id'];
$xpGanada = $_POST['xp'];
$monedasGanadas = $_POST['monedas'];
$victoria = $_POST['victoria']; // 1 si gana, 0 si pierde
$palabra = $_POST['palabra'];
$fallos = $_POST['fallos'];

// 1. Sacamos los datos actuales del jugador
$sql = "SELECT * FROM player WHERE id = $id";
$resultado = mysqli_query($conexion, $sql);
$fila = mysqli_fetch_assoc($resultado);

// 2. Calculamos los nuevos valores
$xpActual = $fila['xp_actual'] + $xpGanada;
$xpTotal = $fila['xp_total'] + $xpGanada;
$nivel = $fila['nivel'];

if ($xpActual < 0) $xpActual = 0;
if ($xpTotal < 0) $xpTotal = 0;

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

// 3. Actualizamos las estadísticas del jugador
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

// 4. Insertamos la partida en el historial
$resultadoTexto = ($victoria == 1) ? 'GANADA' : 'PERDIDA';

$insertPartida = "INSERT INTO partidas (player_id, palabra, resultado, fallos, xp_ganada, monedas_ganadas) 
                  VALUES ($id, '$palabra', '$resultadoTexto', $fallos, $xpGanada, $monedasGanadas)";

mysqli_query($conexion, $insertPartida);

echo json_encode(["success" => true]);
?>