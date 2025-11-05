import express from 'express';
import { listarPedidosProdutos, criarPedidoProduto, atualizarPedidoProduto, excluirPedidoProduto } from '../controllers/pedidosProdutosController.js';
const r = express.Router();
r.get('/', listarPedidosProdutos);
r.post('/', criarPedidoProduto);
r.put('/:id', atualizarPedidoProduto);
r.delete('/:id', excluirPedidoProduto);
export default r;
