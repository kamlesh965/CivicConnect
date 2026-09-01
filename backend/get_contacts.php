<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

require_once "db.php";

try {

    $query = new MongoDB\Driver\Query(
        [],
        [
            "sort" => [
                "createdAt" => -1
            ]
        ]
    );

    $cursor = $manager->executeQuery(
        "CivicConnect.contact_messages",
        $query
    );

    $messages = [];

    foreach ($cursor as $message) {

        $messages[] = [

            "id" => isset($message->_id)
                ? (string) $message->_id
                : "",

            "name" => $message->name ?? "",

            "email" => $message->email ?? "",

            "message" => $message->message ?? "",

            "read" => isset($message->read)
                ? (bool) $message->read
                : false,

            "date" => isset($message->createdAt)
                ? $message->createdAt
                    ->toDateTime()
                    ->format("Y-m-d H:i:s")
                : ""

        ];

    }

    echo json_encode([
        "success" => true,
        "messages" => $messages
    ]);

} catch (Throwable $e) {

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);

}

?>