
const express = require('express');
const cors = require('cors');
const registrosRoutes = require('./routes/registros');

const app = express();
const PORT = 3000;

// Permite a comunicação com o aplicativo
app.use(cors());

// Permite receber dados em formato JSON
app.use(express.json());

// Rota inicial da API
app.get('/', (req, res) => {
  res.json({ mensagem: 'API Meu Brasil funcionando!' });
});

// Rotas de registros
app.use('/registros', registrosRoutes);

// Inicia o servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
