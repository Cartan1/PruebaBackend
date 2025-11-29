import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import CarritoRouter from './src/routes/CarritoDeCompraRoutes.js'
import UsuarioRouter from './src/routes/UsuarioRoutes.js'

//categoria routes para app
//jean carlo
import categoriaRoutes from './src/routes/CategoriaRoutes.js';


app.use('/categoria', categoriaRoutes);
//

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/carrito', CarritoRouter);
app.use('/usuario', UsuarioRouter);

export default app;
