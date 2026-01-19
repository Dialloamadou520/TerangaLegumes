<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, PUT");
header("Access-Control-Allow-Headers: Content-Type");

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    try {
        $status = isset($_GET['status']) ? $_GET['status'] : null;
        
        $query = "SELECT o.*, c.first_name, c.last_name, c.email, c.phone,
                  (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as items_count
                  FROM orders o
                  JOIN customers c ON o.customer_id = c.id";
        
        if ($status && $status !== 'all') {
            $query .= " WHERE o.status = :status";
        }
        
        $query .= " ORDER BY o.created_at DESC";
        
        $stmt = $db->prepare($query);
        
        if ($status && $status !== 'all') {
            $stmt->bindParam(':status', $status);
        }
        
        $stmt->execute();
        $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

        http_response_code(200);
        echo json_encode(array("orders" => $orders));

    } catch(Exception $e) {
        http_response_code(500);
        echo json_encode(array("message" => "Error: " . $e->getMessage()));
    }

} elseif ($method === 'PUT') {
    $data = json_decode(file_get_contents("php://input"));
    
    if (!empty($data->id) && !empty($data->status)) {
        try {
            $query = "UPDATE orders SET status = :status WHERE id = :id";
            $stmt = $db->prepare($query);
            
            $stmt->bindParam(':status', $data->status);
            $stmt->bindParam(':id', $data->id);
            
            if ($stmt->execute()) {
                http_response_code(200);
                echo json_encode(array("message" => "Order status updated successfully."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Unable to update order status."));
            }
        } catch(Exception $e) {
            http_response_code(500);
            echo json_encode(array("message" => "Error: " . $e->getMessage()));
        }
    } else {
        http_response_code(400);
        echo json_encode(array("message" => "Incomplete data."));
    }
}
?>
