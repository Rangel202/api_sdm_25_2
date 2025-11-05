import connection from '../database/connection.js';

export const listarPedidosProdutos = (req, res) => {
  connection.query('SELECT * FROM pedidos_produtos', (err, results) => {
    if (err) return res.status(500).send('Erro ao buscar itens do pedido');
    res.json(results);
  });
};

export const criarPedidoProduto = (req, res) => {
  const { pedido_id, produto_id, preco, quantidade } = req.body;
  connection.query('INSERT INTO pedidos_produtos (pedido_id, produto_id, preco, quantidade) VALUES (?, ?, ?, ?)', [pedido_id, produto_id, preco, quantidade], (err, result) => {
    if (err) return res.status(500).send('Erro ao cadastrar item do pedido');
    res.status(201).json({ mensagem: 'Item do pedido cadastrado', id: result.insertId });
  });
};

export const atualizarPedidoProduto = (req, res) => {
  const { id } = req.params;
  const { pedido_id, produto_id, preco, quantidade } = req.body;
  connection.query('UPDATE pedidos_produtos SET pedido_id=?, produto_id=?, preco=?, quantidade=? WHERE id=?', [pedido_id, produto_id, preco, quantidade, id], (err) => {
    if (err) return res.status(500).send('Erro ao atualizar item do pedido');
    res.send('Item do pedido atualizado');
  });
};

export const excluirPedidoProduto = (req, res) => {
  const { id } = req.params;
  connection.query('DELETE FROM pedidos_produtos WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send('Erro ao excluir item do pedido');
    res.send('Item do pedido excluído');
  });
};
