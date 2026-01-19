<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if(
    !empty($data->name) &&
    !empty($data->email) &&
    !empty($data->subject) &&
    !empty($data->message)
) {
    $query = "INSERT INTO contact_messages 
              SET name=:name, email=:email, phone=:phone,
                  subject=:subject, message=:message";
    
    $stmt = $db->prepare($query);
    
    $stmt->bindParam(":name", $data->name);
    $stmt->bindParam(":email", $data->email);
    $phone = isset($data->phone) ? $data->phone : '';
    $stmt->bindParam(":phone", $phone);
    $stmt->bindParam(":subject", $data->subject);
    $stmt->bindParam(":message", $data->message);
    
    if($stmt->execute()) {
        http_response_code(201);
        echo json_encode(array("message" => "Message was sent successfully."));
    } else {
        http_response_code(503);
        echo json_encode(array("message" => "Unable to send message."));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to send message. Data is incomplete."));
}
?>
