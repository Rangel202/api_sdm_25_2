import express from 'express';
import { listarClientes, criarCliente, atualizarCliente, excluirCliente } from '../controllers/clientesController.js';
const r = express.Router();
r.get('/', listarClientes);
r.post('/', criarCliente);
r.put('/:id', atualizarCliente);
r.delete('/:id', excluirCliente);
export default r;
