const express = require('express');
const app = express();
app.use(express.json());

//banco mokado em memória
let produtos = [
    { id: 1, nome: 'Teclado', preco: 100},
    { id: 2, nome: 'Mouse', preco: 50},
]

app.get('/', (req, res) => res.status(200).send('API funfou!'));

app.listen(3000, () => console.log('API rodando em hhtp://localhost:3000'));

// get /produtos (lista todos)
app.get('/produtos', (req, res) => {
    res.status(200).json(produtos);
});