-- Table des utilisateurs administrateurs
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'super_admin') DEFAULT 'admin',
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertion d'un compte administrateur par défaut
-- Email: admin@terangalegumes.sn
-- Mot de passe: admin123
INSERT INTO admin_users (name, email, password, role) VALUES
('Administrateur', 'admin@terangalegumes.sn', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'super_admin');

-- Note: Le mot de passe est hashé avec password_hash() de PHP
-- Pour créer un nouveau mot de passe hashé, utilisez:
-- <?php echo password_hash('votre_mot_de_passe', PASSWORD_DEFAULT); ?>
