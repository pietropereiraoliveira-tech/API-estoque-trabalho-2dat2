const express = require('express');
const rotasProdutos = require('./rotas/produtos');

const app = express();

const PORT = 3000

app.use(express.json());
app.use('/produtos', rotasProdutos);

app.get('/', (req, res) => {
    res.json({
         mensagem: 'API de estque rodando',
        endpoints: {
            listarTodos: 'GET /produtos',
            buscarPorId: 'GET /produtos/:id', 
            cadastrar: 'POST /produtos',
            atualizar: 'PUT /produtos/:id', 
            deletar: 'DELETE /produtos/:id',
        }
    });
});

app.listen(PORT, () => {
    console.log('Servidor rodando em http://localhost:${PORT}');
})