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

    $id = $data["id"] ?? "";

    if ($id === "") {

        echo json_encode([
            "success" => false,
            "message" => "Message ID is required"
        ]);

        exit;
    }


    // MongoDB ObjectId

    $objectId =
        new MongoDB\BSON\ObjectId($id);


    // Update operation

    $bulk =
        new MongoDB\Driver\BulkWrite();


    $bulk->update(

        [
            "_id" => $objectId
        ],

        [
            '$set' => [
                "status" => "Read"
            ]
        ]

    );


    // Execute update

    $result =
        $manager->executeBulkWrite(
            "CivicConnect.contact_messages",
            $bulk
        );


    echo json_encode([

        "success" => true,

        "message" =>
            "Message marked as read"

    ]);


} catch (Throwable $e) {

    echo json_encode([

        "success" => false,

        "message" =>
            $e->getMessage()

    ]);

}

?>