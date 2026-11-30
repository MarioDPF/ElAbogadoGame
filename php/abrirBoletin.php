<?php
header('Content-Type: application/json; charset=utf-8');

$conexion = new mysqli("localhost", "root", "", "ahorcado");
if ($conexion->connect_error) {
    echo json_encode(['success' => false, 'error' => 'Error de conexión']);
    exit;
}
$conexion->set_charset("utf8mb4");

$id = isset($_POST['id']) ? intval($_POST['id']) : 0;
$costeBoletin = 100;

if ($id <= 0) {
    echo json_encode(['success' => false, 'error' => 'ID no válido']);
    exit;
}

$tipoCaja = isset($_POST['tipo_caja']) ? $_POST['tipo_caja'] : 'titulos';

$poolsPorCaja = [
    'titulos' => [
        ['rareza' => 'COMUN', 'peso' => 25, 'tipo' => 'monedas', 'valor' => 'coins_40', 'nombre' => 'Fianza Devuelta (+40 🪙)', 'monedas' => 40],
        ['rareza' => 'RARO', 'peso' => 17, 'tipo' => 'monedas', 'valor' => 'coins_75', 'nombre' => 'Minuta del Juzgado (+75 🪙)', 'monedas' => 75],
        ['rareza' => 'COMUN', 'peso' => 22, 'tipo' => 'titulo', 'valor' => 'PASANTE NOVATO', 'nombre' => 'Título: PASANTE NOVATO', 'monedas' => 0],
        ['rareza' => 'RARO', 'peso' => 18, 'tipo' => 'titulo', 'valor' => 'ABOGADO DIABLO', 'nombre' => 'Título: ABOGADO DIABLO', 'monedas' => 0],
        ['rareza' => 'EPICO', 'peso' => 13, 'tipo' => 'titulo', 'valor' => 'AZOTE DE FISCALES', 'nombre' => 'Título: AZOTE DE FISCALES', 'monedas' => 0],
        ['rareza' => 'LEGENDARIO', 'peso' => 5, 'tipo' => 'titulo', 'valor' => 'SEÑOR DEL ESTRADO', 'nombre' => 'Título: SEÑOR DEL ESTRADO', 'monedas' => 0]
    ],
    'temas' => [
        ['rareza' => 'COMUN', 'peso' => 25, 'tipo' => 'monedas', 'valor' => 'coins_35', 'nombre' => 'Tinta Sobrante (+35 🪙)', 'monedas' => 35],
        ['rareza' => 'RARO', 'peso' => 17, 'tipo' => 'monedas', 'valor' => 'coins_70', 'nombre' => 'Subvención de Papel (+70 🪙)', 'monedas' => 70],
        ['rareza' => 'COMUN', 'peso' => 22, 'tipo' => 'color_skin', 'valor' => 'tema-nordico', 'nombre' => 'Azul Nórdico', 'monedas' => 0],
        ['rareza' => 'RARO', 'peso' => 18, 'tipo' => 'color_skin', 'valor' => 'tema-esmeralda', 'nombre' => 'Pizarra Esmeralda', 'monedas' => 0],
        ['rareza' => 'EPICO', 'peso' => 13, 'tipo' => 'color_skin', 'valor' => 'tema-carmin', 'nombre' => 'Audiencia Carmesí', 'monedas' => 0],
        ['rareza' => 'LEGENDARIO', 'peso' => 5, 'tipo' => 'color_skin', 'valor' => 'tema-medianoche', 'nombre' => 'Sala Medianoche', 'monedas' => 0]
    ],
    'punteros' => [
        ['rareza' => 'COMUN', 'peso' => 25, 'tipo' => 'monedas', 'valor' => 'coins_40', 'nombre' => 'Resto de Tiza (+40 🪙)', 'monedas' => 40],
        ['rareza' => 'RARO', 'peso' => 17, 'tipo' => 'monedas', 'valor' => 'coins_80', 'nombre' => 'Propina de Secretaría (+80 🪙)', 'monedas' => 80],
        ['rareza' => 'COMUN', 'peso' => 22, 'tipo' => 'mouse_skin', 'valor' => 'cursor-tiza', 'nombre' => 'Tiza Blanca', 'monedas' => 0],
        ['rareza' => 'RARO', 'peso' => 18, 'tipo' => 'mouse_skin', 'valor' => 'cursor-esmeralda', 'nombre' => 'Tiza Esmeralda', 'monedas' => 0],
        ['rareza' => 'EPICO', 'peso' => 13, 'tipo' => 'mouse_skin', 'valor' => 'cursor-rubi', 'nombre' => 'Pluma Rubí', 'monedas' => 0],
        ['rareza' => 'LEGENDARIO', 'peso' => 5, 'tipo' => 'mouse_skin', 'valor' => 'cursor-sombra', 'nombre' => 'Puntero Sombrío', 'monedas' => 0]
    ]
];

$pool = isset($poolsPorCaja[$tipoCaja]) ? $poolsPorCaja[$tipoCaja] : $poolsPorCaja['titulos'];

$stmt = $conexion->prepare("SELECT monedas FROM player WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$res = $stmt->get_result();
$jugador = $res->fetch_assoc();
$stmt->close();

if (!$jugador) {
    echo json_encode(['success' => false, 'error' => 'Jugador no encontrado']);
    exit;
}

$monedasActuales = intval($jugador['monedas']);
if ($monedasActuales < $costeBoletin) {
    echo json_encode(['success' => false, 'error' => 'No tienes suficientes monedas (necesitas ' . $costeBoletin . ')']);
    exit;
}

$totalPeso = array_sum(array_column($pool, 'peso'));
$tirada = random_int(1, $totalPeso);
$acumulado = 0;
$premio = $pool[0];

foreach ($pool as $item) {
    $acumulado += $item['peso'];
    if ($tirada <= $acumulado) {
        $premio = $item;
        break;
    }
}

$conexion->begin_transaction();

try {
    $nuevasMonedas = $monedasActuales - $costeBoletin + intval($premio['monedas']);
    $stmtUpd = $conexion->prepare("UPDATE player SET monedas = ? WHERE id = ?");
    $stmtUpd->bind_param("ii", $nuevasMonedas, $id);
    $stmtUpd->execute();
    $stmtUpd->close();

    $duplicado = false;
    if ($premio['tipo'] !== 'monedas') {
        $stmtChk = $conexion->prepare("SELECT id FROM inventario_jugador WHERE player_id = ? AND tipo = ? AND valor = ?");
        $stmtChk->bind_param("iss", $id, $premio['tipo'], $premio['valor']);
        $stmtChk->execute();
        $existe = $stmtChk->get_result()->num_rows > 0;
        $stmtChk->close();

        if ($existe) {
            $duplicado = true;
            $compensacion = 40;
            $nuevasMonedas += $compensacion;
            $stmtComp = $conexion->prepare("UPDATE player SET monedas = ? WHERE id = ?");
            $stmtComp->bind_param("ii", $nuevasMonedas, $id);
            $stmtComp->execute();
            $stmtComp->close();
        } else {
            $stmtIns = $conexion->prepare("INSERT INTO inventario_jugador (player_id, tipo, valor, nombre, rareza) VALUES (?, ?, ?, ?, ?)");
            $stmtIns->bind_param("issss", $id, $premio['tipo'], $premio['valor'], $premio['nombre'], $premio['rareza']);
            $stmtIns->execute();
            $stmtIns->close();
        }
    }

    $conexion->commit();

    echo json_encode([
        'success' => true,
        'monedas' => $nuevasMonedas,
        'duplicado' => $duplicado,
        'premio' => $premio
    ]);
} catch (Exception $e) {
    $conexion->rollback();
    echo json_encode(['success' => false, 'error' => 'Error al procesar el boletín']);
}

$conexion->close();
?>