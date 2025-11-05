import connection from '../database/connection.js';

// Listar clientes
export const listarClientes = (req, res) => {
  connection.query('SELECT * FROM clientes', (err, results) => {
    if (err) return res.status(500).send('Erro ao buscar clientes');
    res.json(results);
  });
};

// Criar cliente
export const criarCliente = (req, res) => {
  const { nome, altura, nascimento, cidade_id } = req.body;
  const sql = 'INSERT INTO clientes (nome, altura, nascimento, cidade_id) VALUES (?, ?, ?, ?)';
  connection.query(sql, [nome, altura, nascimento, cidade_id], (err, result) => {
    if (err) return res.status(500).send('Erro ao cadastrar cliente');
    res.status(201).json({ mensagem: 'Cliente cadastrado', id: result.insertId });
  });
};

// Atualizar cliente
export const atualizarCliente = (req, res) => {
  const { id } = req.params;
  const { nome, altura, nascimento, cidade_id } = req.body;
  const sql = 'UPDATE clientes SET nome=?, altura=?, nascimento=?, cidade_id=? WHERE id=?';
  connection.query(sql, [nome, altura, nascimento, cidade_id, id], (err) => {
    if (err) return res.status(500).send('Erro ao atualizar cliente');
    res.send('Cliente atualizado');
  });
};

// Excluir cliente
export const excluirCliente = (req, res) => {
  const { id } = req.params;
  connection.query('DELETE FROM clientes WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send('Erro ao excluir cliente');
    res.send('Cliente excluído');
  });
};
