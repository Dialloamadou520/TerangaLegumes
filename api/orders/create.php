<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/env.php';
include_once '../config/database.php';
include_once '../services/WhatsAppService.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if(
    !empty($data->customer->firstName) &&
    !empty($data->customer->lastName) &&
    !empty($data->customer->email) &&
    !empty($data->customer->phone) &&
    !empty($data->customer->address) &&
    !empty($data->items)
) {
    try {
        $db->beginTransaction();

        $query = "INSERT INTO customers 
                  SET first_name=:first_name, last_name=:last_name, 
                      email=:email, phone=:phone, address=:address, city=:city";
        
        $stmt = $db->prepare($query);
        
        $stmt->bindParam(":first_name", $data->customer->firstName);
        $stmt->bindParam(":last_name", $data->customer->lastName);
        $stmt->bindParam(":email", $data->customer->email);
        $stmt->bindParam(":phone", $data->customer->phone);
        $stmt->bindParam(":address", $data->customer->address);
        $stmt->bindParam(":city", $data->customer->city);
        
        $stmt->execute();
        $customer_id = $db->lastInsertId();

        $total_amount = 0;
        foreach($data->items as $item) {
            $total_amount += $item->price * $item->quantity;
        }

        $query = "INSERT INTO orders 
                  SET customer_id=:customer_id, total_amount=:total_amount,
                      delivery_address=:delivery_address, delivery_city=:delivery_city,
                      notes=:notes, status='pending'";
        
        $stmt = $db->prepare($query);
        
        $stmt->bindParam(":customer_id", $customer_id);
        $stmt->bindParam(":total_amount", $total_amount);
        $stmt->bindParam(":delivery_address", $data->customer->address);
        $stmt->bindParam(":delivery_city", $data->customer->city);
        $notes = isset($data->customer->notes) ? $data->customer->notes : '';
        $stmt->bindParam(":notes", $notes);
        
        $stmt->execute();
        $order_id = $db->lastInsertId();

        $query = "INSERT INTO order_items 
                  SET order_id=:order_id, product_id=:product_id,
                      quantity=:quantity, unit_price=:unit_price, subtotal=:subtotal";
        
        $stmt = $db->prepare($query);
        
        foreach($data->items as $item) {
            $subtotal = $item->price * $item->quantity;
            
            $stmt->bindParam(":order_id", $order_id);
            $stmt->bindParam(":product_id", $item->id);
            $stmt->bindParam(":quantity", $item->quantity);
            $stmt->bindParam(":unit_price", $item->price);
            $stmt->bindParam(":subtotal", $subtotal);
            
            $stmt->execute();
        }

        $db->commit();

        $whatsapp = new WhatsAppService();
        $orderNotificationData = array(
            'order_id' => $order_id,
            'customer' => array(
                'firstName' => $data->customer->firstName,
                'lastName' => $data->customer->lastName,
                'email' => $data->customer->email,
                'phone' => $data->customer->phone,
                'address' => $data->customer->address,
                'city' => $data->customer->city,
                'notes' => isset($data->customer->notes) ? $data->customer->notes : ''
            ),
            'items' => $data->items,
            'total_amount' => $total_amount
        );
        
        $whatsapp->sendOrderNotification($orderNotificationData);

        http_response_code(201);
        echo json_encode(array(
            "message" => "Order was created successfully.",
            "order_id" => $order_id
        ));
    } catch(Exception $e) {
        $db->rollBack();
        
        http_response_code(503);
        echo json_encode(array("message" => "Unable to create order. " . $e->getMessage()));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to create order. Data is incomplete."));
}
?>
