import connection from '../database/connection.js';

export const listarPedidos = (req, res) => {
  connection.query('SELECT * FROM pedidos', (err, results) => {
    if (err) return res.status(500).send('Erro ao buscar pedidos');
    res.json(results);
  });
};

export const criarPedido = (req, res) => {
  const { horario, endereco, cliente_id } = req.body;
  const sql = 'INSERT INTO pedidos (horario, endereco, cliente_id) VALUES (?, ?, ?)';
  connection.query(sql, [horario, endereco, cliente_id], (err, result) => {
    if (err) return res.status(500).send('Erro ao cadastrar pedido');
    res.status(201).json({ mensagem: 'Pedido criado', id: result.insertId });
  });
};

export const atualizarPedido = (req, res) => {
  const { id } = req.params;
  const { horario, endereco, cliente_id } = req.body;
  const sql = 'UPDATE pedidos SET horario=?, endereco=?, cliente_id=? WHERE id=?';
  connection.query(sql, [horario, endereco, cliente_id, id], (err) => {
    if (err) return res.status(500).send('Erro ao atualizar pedido');
    res.send('Pedido atualizado');
  });
};

export const excluirPedido = (req, res) => {
  const { id } = req.params;
  connection.query('DELETE FROM pedidos WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send('Erro ao excluir pedido');
    res.send('Pedido excluído');
  });
};
