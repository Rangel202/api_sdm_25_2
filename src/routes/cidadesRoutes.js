import express from 'express';
import { listarCidades, criarCidade, atualizarCidade, excluirCidade } from '../controllers/cidadesController.js';
const r = express.Router();
r.get('/', listarCidades);
r.post('/', criarCidade);
r.put('/:id', atualizarCidade);
r.delete('/:id', excluirCidade);
export default r;
