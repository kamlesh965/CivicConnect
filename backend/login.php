<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

require_once "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? "";
$password = $data["password"] ?? "";

if ($email === "" || $password === "") {

    echo json_encode([
        "success" => false,
        "message" => "Email and password are required"
    ]);

    exit;
}

try {

    $filter = [
        "email" => $email
    ];

    $query = new MongoDB\Driver\Query($filter);

    $cursor = $manager->executeQuery(
        "CivicConnect.users",
        $query
    );

    $users = $cursor->toArray();

    if (count($users) === 0) {

        echo json_encode([
            "success" => false,
            "message" => "Invalid email or password"
        ]);

        exit;
    }

    $user = $users[0];

    if (!password_verify($password, $user->password)) {

        echo json_encode([
            "success" => false,
            "message" => "Invalid email or password"
        ]);

        exit;
    }

    echo json_encode([
        "success" => true,
        "message" => "Login successful"
    ]);

} catch (Exception $e) {

    echo json_encode([
        "success" => false,
        "message" => "Database error: " . $e->getMessage()
    ]);

}

?>