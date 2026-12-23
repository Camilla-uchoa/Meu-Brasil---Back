
const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// Caminho do arquivo onde os registros serão armazenados
const arquivo = path.join(__dirname, '../../data/registros.json');

// Função para ler os registros salvos
function lerRegistros() {
  const conteudo = fs.readFileSync(arquivo, 'utf8');
  return JSON.parse(conteudo);
}

// ROTA GET: consultar os registros
router.get('/', (req, res) => {
  try {
    const registros = lerRegistros();
    res.json(registros);
  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao buscar registros.' });
  }
});

// ROTA POST: salvar uma nova localização
router.post('/', (req, res) => {
  try {
    const { municipio, codigoIBGE, latitude, longitude } = req.body;

    if (
      !municipio ||
      codigoIBGE === undefined ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      return res.status(400).json({ mensagem: 'Dados inválidos.' });
    }

    const registros = lerRegistros();

    const novoRegistro = {
      id: Date.now(),
      municipio,
      codigoIBGE,
      latitude,
      longitude,
      data: new Date().toISOString()
    };

    registros.push(novoRegistro);

    fs.writeFileSync(
      arquivo,
      JSON.stringify(registros, null, 2)
    );

    res.status(201).json({
      mensagem: 'Localização salva com sucesso!',
      registro: novoRegistro
    });

  } catch (error) {
    res.status(500).json({ mensagem: 'Erro ao salvar localização.' });
  }
});

module.exports = router;
