<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once "db.php";

try {

    // React se normal POST data receive karo
    $id = $_POST["id"] ?? "";
    $status = $_POST["status"] ?? "";

    if ($id === "" || $status === "") {
        echo json_encode([
            "success" => false,
            "message" => "ID and status are required"
        ]);
        exit;
    }

    // MongoDB ObjectId
    $objectId = new MongoDB\BSON\ObjectId($id);

    // Update operation
    $bulk = new MongoDB\Driver\BulkWrite();

    $bulk->update(
        ["_id" => $objectId],
        [
            '$set' => [
                "status" => $status
            ]
        ]
    );

    // MongoDB mein update
    $result = $manager->executeBulkWrite(
        "CivicConnect.reports",
        $bulk
    );

    echo json_encode([
        "success" => true,
        "message" => "Report status updated successfully"
    ]);

} catch (Throwable $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}

?>