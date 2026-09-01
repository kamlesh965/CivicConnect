<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

// OPTIONS request handle
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

require_once "db.php";

// React se JSON data receive karo
$data = json_decode(file_get_contents("php://input"), true);

$name = $data["name"] ?? "";
$email = $data["email"] ?? "";
$password = $data["password"] ?? "";

// Required fields check
if ($name === "" || $email === "" || $password === "") {

    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);

    exit;
}

// Password ko secure tarike se hash karo
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// MongoDB document
$document = [
    "name" => $name,
    "email" => $email,
    "password" => $hashedPassword,
    "createdAt" => new MongoDB\BSON\UTCDateTime()
];

// MongoDB insert
$bulk = new MongoDB\Driver\BulkWrite();

$bulk->insert($document);

try {

    $manager->executeBulkWrite(
        "CivicConnect.users",
        $bulk
    );

    echo json_encode([
        "success" => true,
        "message" => "Account created successfully"
    ]);

} catch (Exception $e) {

    echo json_encode([
        "success" => false,
        "message" => "Database error: " . $e->getMessage()
    ]);

}

?>