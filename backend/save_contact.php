<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

require_once "db.php";

try {

    $data = json_decode(
        file_get_contents("php://input"),
        true
    );

    $name = trim($data["name"] ?? "");
    $email = trim($data["email"] ?? "");
    $message = trim($data["message"] ?? "");

    if (
        $name === "" ||
        $email === "" ||
        $message === ""
    ) {

        echo json_encode([
            "success" => false,
            "message" => "All fields are required"
        ]);

        exit;
    }


    $bulk = new MongoDB\Driver\BulkWrite();


    $bulk->insert([

        "name" => $name,

        "email" => $email,

        "message" => $message,

        // Admin ne abhi message nahi padha
        "read" => false,

        "createdAt" =>
            new MongoDB\BSON\UTCDateTime()

    ]);


    $manager->executeBulkWrite(
        "CivicConnect.contact_messages",
        $bulk
    );


    echo json_encode([

        "success" => true,

        "message" =>
            "Message sent successfully"

    ]);


} catch (Throwable $e) {

    echo json_encode([

        "success" => false,

        "message" => $e->getMessage()

    ]);

}

?>