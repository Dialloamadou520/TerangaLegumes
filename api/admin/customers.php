<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

try {
    $query = "SELECT c.*,
              COUNT(DISTINCT o.id) as orders_count,
              COALESCE(SUM(o.total_amount), 0) as total_spent,
              MAX(o.created_at) as last_order_date
              FROM customers c
              LEFT JOIN orders o ON c.id = o.customer_id
              GROUP BY c.id
              ORDER BY total_spent DESC";
    
    $stmt = $db->prepare($query);
    $stmt->execute();
    $customers = $stmt->fetchAll(PDO::FETCH_ASSOC);

    http_response_code(200);
    echo json_encode(array("customers" => $customers));

} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(array("message" => "Error: " . $e->getMessage()));
}
?>
