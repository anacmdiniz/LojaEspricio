
const express = require("express");
const app = express(); 

// importa as rotas dos produtos e clientes
const { produtoRoutes } = require("./src/routes/produtoRoutes");
const { clienteRoutes } = require("./src/routes/clienteRoutes");

const PORT = 8081; // Porta onde o servidor vai rodar

app.use(express.json());

// usa as rotas de produtos e clientes na raiz do servidor
app.use('/', produtoRoutes);
app.use('/', clienteRoutes);

// inicia o servidor e exibe uma mensagem no console
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
