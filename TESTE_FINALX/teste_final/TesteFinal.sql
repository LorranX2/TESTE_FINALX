-- 1) Banco
CREATE DATABASE IF NOT EXISTS sistema_login;

USE sistema_login;


-- 2) Tabela de usuários (email único + hash da senha)
CREATE TABLE IF NOT EXISTS usuarios (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
 
 CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT
);

CREATE TABLE filmes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    ano_lancamento YEAR,
    id_categoria INT,
    FOREIGN KEY (id_categoria) REFERENCES categorias(id)
    
);
 
  SELECT * FROM filmes;
 SELECT * FROM categorias;
SELECT * FROM usuarios;
#drop table usuarios;