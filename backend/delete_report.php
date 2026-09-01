<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once "db.php";

try {

    $id = $_POST["id"] ?? "";

    if ($id === "") {
        echo json_encode([
            "success" => false,
            "message" => "Report ID is required"
        ]);
        exit;
    }

    $objectId = new MongoDB\BSON\ObjectId($id);

    $bulk = new MongoDB\Driver\BulkWrite();

    $bulk->delete(
        ["_id" => $objectId]
    );

    $result = $manager->executeBulkWrite(
        "CivicConnect.reports",
        $bulk
    );

    echo json_encode([
        "success" => true,
        "message" => "Report deleted successfully"
    ]);

} catch (Throwable $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}

?>