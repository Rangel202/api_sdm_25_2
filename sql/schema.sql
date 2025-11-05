CREATE DATABASE IF NOT EXISTS sdm_25_2;
USE sdm_25_2;

CREATE TABLE IF NOT EXISTS cidades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  altura DOUBLE,
  nascimento DATE,
  cidade_id INT,
  FOREIGN KEY (cidade_id) REFERENCES cidades(id)
);

CREATE TABLE IF NOT EXISTS produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  preco DOUBLE,
  quantidade DOUBLE,
  categoria_id INT,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

CREATE TABLE IF NOT EXISTS pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  horario DATETIME,
  endereco VARCHAR(200),
  cliente_id INT,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE IF NOT EXISTS pedidos_produtos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pedido_id INT,
  produto_id INT,
  preco DOUBLE,
  quantidade DOUBLE,
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
  FOREIGN KEY (produto_id) REFERENCES produtos(id)
);

-- Dados de exemplo
INSERT INTO cidades (nome) VALUES ('São Paulo'), ('Rio de Janeiro'), ('Curitiba');
INSERT INTO categorias (nome) VALUES ('Eletrônicos'), ('Roupas'), ('Alimentos');
INSERT INTO clientes (nome, altura, nascimento, cidade_id) VALUES ('João Silva',1.8,'1990-05-10',1),('Maria Souza',1.65,'1988-09-22',2);
INSERT INTO produtos (nome, preco, quantidade, categoria_id) VALUES ('Notebook',3500,10,1),('Camiseta',59.9,50,2);
INSERT INTO pedidos (horario, endereco, cliente_id) VALUES (NOW(),'Rua A, 1',1),(NOW(),'Rua B, 2',2);
INSERT INTO pedidos_produtos (pedido_id, produto_id, preco, quantidade) VALUES (1,1,3500,1),(1,2,59.9,2);
