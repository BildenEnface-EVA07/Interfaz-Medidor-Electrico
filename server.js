require('dotenv').config();
const express = require('express');
const axios = require('axios');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static(__dirname));


app.get('/api/ipfs/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const url = `https://gateway.pinata.cloud/ipfs/${cid}`;
    const { data } = await axios.get(url);
    res.json(data);
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ error: 'Error al leer archivo de IPFS' });
  }
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
