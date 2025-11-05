import express from 'express';
import { listarPedidos, criarPedido, atualizarPedido, excluirPedido } from '../controllers/pedidosController.js';
const r = express.Router();
r.get('/', listarPedidos);
r.post('/', criarPedido);
r.put('/:id', atualizarPedido);
r.delete('/:id', excluirPedido);
export default r;
