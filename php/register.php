<?php
header('Content-Type: application/json; charset=utf-8');

$conexion = new mysqli("localhost", "root", "", "ahorcado");
if ($conexion->connect_error) {
    echo json_encode(["success" => false, "error" => "Error de conexión"]);
    exit;
}
$conexion->set_charset("utf8mb4");

$username = isset($_POST["username"]) ? trim($_POST["username"]) : "";
$pass = isset($_POST["pass"]) ? $_POST["pass"] : "";

if ($username === "" || $pass === "") {
    echo json_encode(["success" => false, "error" => "Faltan usuario o contraseña"]);
    $conexion->close();
    exit;
}

// Comprobar si ya existe el usuario
$stmtCheck = $conexion->prepare("SELECT id FROM player WHERE username = ?");
$stmtCheck->bind_param("s", $username);
$stmtCheck->execute();
$existe = $stmtCheck->get_result()->num_rows > 0;
$stmtCheck->close();

if ($existe) {
    echo json_encode(["success" => false, "error" => "Ese nombre de usuario ya existe"]);
    $conexion->close();
    exit;
}

// default
$nivel = 1;
$monedas = 0;
$xpTotal = 0;
$partidasJugadas = 0;
$partidasGanadas = 0;
$rachaActual = 0;
$mejorRacha = 0;

$stmt = $conexion->prepare(
    "INSERT INTO player (username, pass, nivel, monedas, xp_total, partidas_jugadas, partidas_ganadas, racha_actual, mejor_racha)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);
$stmt->bind_param(
    "ssiiiiiii",
    $username,
    $pass,
    $nivel,
    $monedas,
    $xpTotal,
    $partidasJugadas,
    $partidasGanadas,
    $rachaActual,
    $mejorRacha
);

$ok = $stmt->execute();
$nuevoId = $ok ? $conexion->insert_id : null;

$stmt->close();
$conexion->close();

echo json_encode([
    "success" => $ok,
    "id" => $nuevoId
]);