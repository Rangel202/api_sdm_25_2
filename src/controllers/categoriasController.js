import connection from '../database/connection.js';

export const listarCategorias = (req, res) => {
  connection.query('SELECT * FROM categorias', (err, results) => {
    if (err) return res.status(500).send('Erro ao buscar categorias');
    res.json(results);
  });
};

export const criarCategoria = (req, res) => {
  const { nome } = req.body;
  connection.query('INSERT INTO categorias (nome) VALUES (?)', [nome], (err, result) => {
    if (err) return res.status(500).send('Erro ao cadastrar categoria');
    res.status(201).json({ mensagem: 'Categoria cadastrada', id: result.insertId });
  });
};

export const atualizarCategoria = (req, res) => {
  const { id } = req.params;
  const { nome } = req.body;
  connection.query('UPDATE categorias SET nome=? WHERE id=?', [nome, id], (err) => {
    if (err) return res.status(500).send('Erro ao atualizar categoria');
    res.send('Categoria atualizada');
  });
};

export const excluirCategoria = (req, res) => {
  const { id } = req.params;
  connection.query('DELETE FROM categorias WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send('Erro ao excluir categoria');
    res.send('Categoria excluída');
  });
};
