<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

try {
    $query = "SELECT COUNT(*) as total_orders, 
              SUM(total_amount) as total_revenue,
              AVG(total_amount) as average_order_value
              FROM orders";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $orderStats = $stmt->fetch(PDO::FETCH_ASSOC);

    $query = "SELECT COUNT(*) as total_customers FROM customers";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $customerStats = $stmt->fetch(PDO::FETCH_ASSOC);

    $query = "SELECT COUNT(*) as total_products FROM products WHERE in_stock = TRUE";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $productStats = $stmt->fetch(PDO::FETCH_ASSOC);

    $query = "SELECT p.id, p.name, COUNT(oi.id) as sales, SUM(oi.subtotal) as revenue
              FROM products p
              LEFT JOIN order_items oi ON p.id = oi.product_id
              GROUP BY p.id, p.name
              ORDER BY sales DESC
              LIMIT 5";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $topProducts = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $query = "SELECT o.*, c.first_name, c.last_name, c.email
              FROM orders o
              JOIN customers c ON o.customer_id = c.id
              ORDER BY o.created_at DESC
              LIMIT 5";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $recentOrders = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $query = "SELECT delivery_city as zone, COUNT(*) as orders
              FROM orders
              GROUP BY delivery_city
              ORDER BY orders DESC";
    $stmt = $db->prepare($query);
    $stmt->execute();
    $deliveryZones = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $total = array_sum(array_column($deliveryZones, 'orders'));
    foreach ($deliveryZones as &$zone) {
        $zone['percentage'] = $total > 0 ? round(($zone['orders'] / $total) * 100, 1) : 0;
    }

    $stats = array(
        "totalRevenue" => floatval($orderStats['total_revenue'] ?? 0),
        "totalOrders" => intval($orderStats['total_orders'] ?? 0),
        "totalCustomers" => intval($customerStats['total_customers'] ?? 0),
        "totalProducts" => intval($productStats['total_products'] ?? 0),
        "averageOrderValue" => floatval($orderStats['average_order_value'] ?? 0),
        "topProducts" => $topProducts,
        "recentOrders" => $recentOrders,
        "deliveryZones" => $deliveryZones
    );

    http_response_code(200);
    echo json_encode($stats);

} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(array("message" => "Error fetching stats: " . $e->getMessage()));
}
?>
