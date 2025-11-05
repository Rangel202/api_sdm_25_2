import connection from '../database/connection.js';

export const listarProdutos = (req, res) => {
  connection.query('SELECT * FROM produtos', (err, results) => {
    if (err) return res.status(500).send('Erro ao buscar produtos');
    res.json(results);
  });
};

export const criarProduto = (req, res) => {
  const { nome, preco, quantidade, categoria_id } = req.body;
  const sql = 'INSERT INTO produtos (nome, preco, quantidade, categoria_id) VALUES (?, ?, ?, ?)';
  connection.query(sql, [nome, preco, quantidade, categoria_id], (err, result) => {
    if (err) return res.status(500).send('Erro ao cadastrar produto');
    res.status(201).json({ mensagem: 'Produto cadastrado', id: result.insertId });
  });
};

export const atualizarProduto = (req, res) => {
  const { id } = req.params;
  const { nome, preco, quantidade, categoria_id } = req.body;
  const sql = 'UPDATE produtos SET nome=?, preco=?, quantidade=?, categoria_id=? WHERE id=?';
  connection.query(sql, [nome, preco, quantidade, categoria_id, id], (err) => {
    if (err) return res.status(500).send('Erro ao atualizar produto');
    res.send('Produto atualizado');
  });
};

export const excluirProduto = (req, res) => {
  const { id } = req.params;
  connection.query('DELETE FROM produtos WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send('Erro ao excluir produto');
    res.send('Produto excluído');
  });
};
