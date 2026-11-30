<?php
$conexion = mysqli_connect("localhost", "root", "", "ahorcado");

$username = $_POST['username'];
$sql = "DELETE FROM player WHERE username = '$username'";

if (mysqli_query($conexion, $sql)) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false]);
}
?>