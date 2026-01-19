<?php
class Product {
    private $conn;
    private $table_name = "products";

    public $id;
    public $name;
    public $category_id;
    public $price;
    public $unit;
    public $image;
    public $description;
    public $in_stock;
    public $is_season;

    public function __construct($db) {
        $this->conn = $db;
    }

    public function read() {
        $query = "SELECT p.*, c.name as category_name 
                  FROM " . $this->table_name . " p
                  LEFT JOIN categories c ON p.category_id = c.id
                  WHERE p.in_stock = TRUE
                  ORDER BY p.is_season DESC, p.name ASC";

        $stmt = $this->conn->prepare($query);
        $stmt->execute();

        return $stmt;
    }

    public function readOne() {
        $query = "SELECT p.*, c.name as category_name 
                  FROM " . $this->table_name . " p
                  LEFT JOIN categories c ON p.category_id = c.id
                  WHERE p.id = ?
                  LIMIT 0,1";

        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if($row) {
            $this->name = $row['name'];
            $this->category_id = $row['category_id'];
            $this->price = $row['price'];
            $this->unit = $row['unit'];
            $this->image = $row['image'];
            $this->description = $row['description'];
            $this->in_stock = $row['in_stock'];
            $this->is_season = $row['is_season'];
            return true;
        }

        return false;
    }

    public function create() {
        $query = "INSERT INTO " . $this->table_name . "
                  SET name=:name, category_id=:category_id, price=:price, 
                      unit=:unit, image=:image, description=:description,
                      in_stock=:in_stock, is_season=:is_season";

        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":name", $this->name);
        $stmt->bindParam(":category_id", $this->category_id);
        $stmt->bindParam(":price", $this->price);
        $stmt->bindParam(":unit", $this->unit);
        $stmt->bindParam(":image", $this->image);
        $stmt->bindParam(":description", $this->description);
        $stmt->bindParam(":in_stock", $this->in_stock);
        $stmt->bindParam(":is_season", $this->is_season);

        if($stmt->execute()) {
            return true;
        }

        return false;
    }

    public function update() {
        $query = "UPDATE " . $this->table_name . "
                  SET name=:name, category_id=:category_id, price=:price,
                      unit=:unit, image=:image, description=:description,
                      in_stock=:in_stock, is_season=:is_season
                  WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $stmt->bindParam(":name", $this->name);
        $stmt->bindParam(":category_id", $this->category_id);
        $stmt->bindParam(":price", $this->price);
        $stmt->bindParam(":unit", $this->unit);
        $stmt->bindParam(":image", $this->image);
        $stmt->bindParam(":description", $this->description);
        $stmt->bindParam(":in_stock", $this->in_stock);
        $stmt->bindParam(":is_season", $this->is_season);
        $stmt->bindParam(":id", $this->id);

        if($stmt->execute()) {
            return true;
        }

        return false;
    }

    public function delete() {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = ?";
        
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);

        if($stmt->execute()) {
            return true;
        }

        return false;
    }
}
?>
