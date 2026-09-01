<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

require_once "db.php";

$title = $_POST["title"] ?? "";
$category = $_POST["category"] ?? "";
$description = $_POST["description"] ?? "";
$location = $_POST["location"] ?? "";

if (
    $title === "" ||
    $category === "" ||
    $description === "" ||
    $location === ""
) {

    echo json_encode([
        "success" => false,
        "message" => "All fields are required"
    ]);

    exit;
}

$document = [
    "title" => $title,
    "category" => $category,
    "description" => $description,
    "location" => $location,
    "status" => "Pending",
    "createdAt" => new MongoDB\BSON\UTCDateTime()
];

try {

    $bulk = new MongoDB\Driver\BulkWrite();

    $bulk->insert($document);

    $manager->executeBulkWrite(
        "CivicConnect.reports",
        $bulk
    );

    echo json_encode([
        "success" => true,
        "message" => "Report submitted successfully"
    ]);

} catch (Exception $e) {

    echo json_encode([
        "success" => false,
        "message" => "Database error: " . $e->getMessage()
    ]);

}

?>