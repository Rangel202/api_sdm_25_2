import connection from '../database/connection.js';

export const listarCidades = (req, res) => {
  connection.query('SELECT * FROM cidades', (err, results) => {
    if (err) return res.status(500).send('Erro ao buscar cidades');
    res.json(results);
  });
};

export const criarCidade = (req, res) => {
  const { nome } = req.body;
  connection.query('INSERT INTO cidades (nome) VALUES (?)', [nome], (err, result) => {
    if (err) return res.status(500).send('Erro ao cadastrar cidade');
    res.status(201).json({ mensagem: 'Cidade cadastrada', id: result.insertId });
  });
};

export const atualizarCidade = (req, res) => {
  const { id } = req.params;
  const { nome } = req.body;
  connection.query('UPDATE cidades SET nome=? WHERE id=?', [nome, id], (err) => {
    if (err) return res.status(500).send('Erro ao atualizar cidade');
    res.send('Cidade atualizada');
  });
};

export const excluirCidade = (req, res) => {
  const { id } = req.params;
  connection.query('DELETE FROM cidades WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send('Erro ao excluir cidade');
    res.send('Cidade excluída');
  });
};
