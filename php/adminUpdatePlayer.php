<?php
$conexion = new mysqli("localhost", "root", "", "ahorcado");

$usernameOriginal = $_POST["usernameOriginal"];
$username = $_POST["username"];
$nivel = (int)$_POST["nivel"];
$monedas = (int)$_POST["monedas"];
$xp_total = (int)$_POST["xp_total"];
$xp_actual = $xp_total % 100;
$partidas_jugadas = (int)$_POST["partidas_jugadas"];
$partidas_ganadas = (int)$_POST["partidas_ganadas"];
$racha_actual = (int)$_POST["racha_actual"];
$mejor_racha = (int)$_POST["mejor_racha"];

$stmt = $conexion->prepare("UPDATE player SET username = ?, nivel = ?, monedas = ?, xp_total = ?, xp_actual = ?, partidas_jugadas = ?, partidas_ganadas = ?, racha_actual = ?, mejor_racha = ? WHERE username = ?");
$stmt->bind_param("siiiiiiiis", $username, $nivel, $monedas, $xp_total, $xp_actual, $partidas_jugadas, $partidas_ganadas, $racha_actual, $mejor_racha, $usernameOriginal);
$ok = $stmt->execute();

header('Content-Type: application/json');
echo json_encode(["success" => $ok]);
$conexion->close();
?>