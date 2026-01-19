<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: PUT");
header("Access-Control-Allow-Headers: Content-Type");

include_once '../config/database.php';
include_once '../models/Product.php';

$database = new Database();
$db = $database->getConnection();

$product = new Product($db);

$data = json_decode(file_get_contents("php://input"));

if(
    !empty($data->id) &&
    !empty($data->name) &&
    !empty($data->category_id) &&
    !empty($data->price)
) {
    $product->id = $data->id;
    $product->name = $data->name;
    $product->category_id = $data->category_id;
    $product->price = $data->price;
    $product->unit = $data->unit;
    $product->image = $data->image ?? '';
    $product->description = $data->description ?? '';
    $product->in_stock = $data->in_stock ?? true;
    $product->is_season = $data->is_season ?? false;

    if($product->update()) {
        http_response_code(200);
        echo json_encode(array("message" => "Product was updated successfully."));
    } else {
        http_response_code(503);
        echo json_encode(array("message" => "Unable to update product."));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Unable to update product. Data is incomplete."));
}
?>
