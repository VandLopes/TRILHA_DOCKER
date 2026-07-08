const express = require('express');

const app = express();

app.get('/api', (req, res) => {
  res.json({ message: 'Backend Node funcionando!' });
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});