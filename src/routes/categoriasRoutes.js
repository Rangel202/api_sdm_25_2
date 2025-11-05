import express from 'express';
import { listarCategorias, criarCategoria, atualizarCategoria, excluirCategoria } from '../controllers/categoriasController.js';
const r = express.Router();
r.get('/', listarCategorias);
r.post('/', criarCategoria);
r.put('/:id', atualizarCategoria);
r.delete('/:id', excluirCategoria);
export default r;
