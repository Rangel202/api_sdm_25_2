import express from 'express';
import clientesRoutes from './routes/clientesRoutes.js';
import produtosRoutes from './routes/produtosRoutes.js';
import pedidosRoutes from './routes/pedidosRoutes.js';
import cidadesRoutes from './routes/cidadesRoutes.js';
import categoriasRoutes from './routes/categoriasRoutes.js';
import pedidosProdutosRoutes from './routes/pedidosProdutosRoutes.js';

const app = express();
app.use(express.json());

app.use('/clientes', clientesRoutes);
app.use('/produtos', produtosRoutes);
app.use('/pedidos', pedidosRoutes);
app.use('/cidades', cidadesRoutes);
app.use('/categorias', categoriasRoutes);
app.use('/pedidos_produtos', pedidosProdutosRoutes);

export default app;
