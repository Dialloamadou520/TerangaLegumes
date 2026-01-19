-- Création de la base de données
CREATE DATABASE IF NOT EXISTS teranga_legumes CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE teranga_legumes;

-- Table des catégories
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des produits
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category_id INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    unit VARCHAR(20) NOT NULL DEFAULT 'kg',
    image VARCHAR(255),
    description TEXT,
    in_stock BOOLEAN DEFAULT TRUE,
    is_season BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des clients
CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    address TEXT,
    city VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des commandes
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'processing', 'delivered', 'cancelled') DEFAULT 'pending',
    delivery_address TEXT NOT NULL,
    delivery_city VARCHAR(50) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des détails de commande
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des messages de contact
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('new', 'read', 'replied') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertion des catégories
INSERT INTO categories (name, description) VALUES
('Légumes fruits', 'Légumes cultivés pour leurs fruits comestibles'),
('Légumes racines', 'Légumes dont on consomme la racine'),
('Légumes feuilles', 'Légumes dont on consomme les feuilles'),
('Légumes bulbes', 'Légumes à bulbe comestible'),
('Légumes tubercules', 'Légumes à tubercule comestible'),
('Légumes gousses', 'Légumes à gousses comestibles');

-- Insertion de produits d'exemple
INSERT INTO products (name, category_id, price, unit, image, description, in_stock, is_season) VALUES
('Tomates', 1, 1500, 'kg', 'https://images.unsplash.com/photo-1546470427-227e0c3e6d3f?w=500&h=500&fit=crop', 'Tomates fraîches et juteuses, cultivées localement', TRUE, TRUE),
('Carottes', 2, 1200, 'kg', 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=500&h=500&fit=crop', 'Carottes croquantes et sucrées', TRUE, TRUE),
('Oignons', 4, 800, 'kg', 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=500&h=500&fit=crop', 'Oignons frais de qualité supérieure', TRUE, TRUE),
('Pommes de terre', 5, 1000, 'kg', 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&h=500&fit=crop', 'Pommes de terre fraîches, idéales pour toutes vos recettes', TRUE, TRUE),
('Salade verte', 3, 500, 'pièce', 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=500&h=500&fit=crop', 'Salade fraîche et croquante', TRUE, TRUE),
('Poivrons', 1, 2000, 'kg', 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500&h=500&fit=crop', 'Poivrons colorés et savoureux', TRUE, TRUE),
('Aubergines', 1, 1800, 'kg', 'https://images.unsplash.com/photo-1659261200833-ec8761558af7?w=500&h=500&fit=crop', 'Aubergines fraîches et tendres', TRUE, FALSE),
('Choux', 3, 1200, 'pièce', 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500&h=500&fit=crop', 'Choux frais et croquants', TRUE, TRUE),
('Haricots verts', 6, 2500, 'kg', 'https://images.unsplash.com/photo-1599119252053-f8ec8c8b8c3f?w=500&h=500&fit=crop', 'Haricots verts tendres et savoureux', TRUE, TRUE),
('Courgettes', 1, 1500, 'kg', 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=500&h=500&fit=crop', 'Courgettes fraîches et délicates', TRUE, FALSE),
('Concombres', 1, 1000, 'kg', 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500&h=500&fit=crop', 'Concombres frais et croquants', TRUE, TRUE),
('Épinards', 3, 1800, 'kg', 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&h=500&fit=crop', 'Épinards frais riches en nutriments', TRUE, TRUE);
