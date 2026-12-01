CREATE DATABASE IF NOT EXISTS resort_dom_basilio
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE resort_dom_basilio;

CREATE TABLE IF NOT EXISTS reservas (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    acomodacao VARCHAR(40) NOT NULL,
    hospedes TINYINT UNSIGNED NOT NULL,
    entrada DATE NOT NULL,
    saida DATE NOT NULL,
    observacoes VARCHAR(500) NULL,
    status ENUM('Pendente', 'Confirmada', 'Cancelada')
        NOT NULL DEFAULT 'Pendente',
    criada_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_reservas_entrada (entrada)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;