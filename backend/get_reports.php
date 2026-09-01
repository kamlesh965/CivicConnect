<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once "db.php";

try {

    $query = new MongoDB\Driver\Query([]);

    $cursor = $manager->executeQuery(
        "CivicConnect.reports",
        $query
    );

    $reports = [];

    foreach ($cursor as $report) {

        $reports[] = [
            "id" => isset($report->_id)
                ? (string) $report->_id
                : "",

            "title" => $report->title ?? "",

            "category" => $report->category ?? "",

            "description" => $report->description ?? "",

            "location" => $report->location ?? "",

            "status" => $report->status ?? "Pending",

            "date" => isset($report->createdAt)
                ? $report->createdAt->toDateTime()->format("Y-m-d H:i:s")
                : ""
        ];
    }

    echo json_encode([
        "success" => true,
        "reports" => $reports
    ]);

} catch (Exception $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}

?>