import express from 'express';
import { listarProdutos, criarProduto, atualizarProduto, excluirProduto } from '../controllers/produtosController.js';
const r = express.Router();
r.get('/', listarProdutos);
r.post('/', criarProduto);
r.put('/:id', atualizarProduto);
r.delete('/:id', excluirProduto);
export default r;
