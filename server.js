// Importa as dependências necessárias
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const app = express();
require('dotenv').config();

// Configura o Express para ler dados de formulários e servir arquivos estáticos
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Cria a conexão com o banco de dados MySQL usando variáveis do .env
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

// Rota POST para salvar dados no banco
app.post('/salvar', (req, res) => {
    const { nome, sobrenome } = req.body;
    const query = 'INSERT INTO pessoas (nome, sobrenome) VALUES (?, ?)';
    
    // Executa a query no banco de dados
    db.execute(query, [nome, sobrenome], (err) => {
        if (err) {
            console.error('Erro ao salvar dados', err);
            res.status(500).send('Erro ao salvar dados');
            return;
        }
        res.send('Dados salvos com sucesso!');
    });
});

// Inicia o servidor na porta 3000
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
