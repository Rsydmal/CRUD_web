const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

let dataSawit = [];
let id = 1;

// CREATE (TAMBAH DATA)
app.post('/api/sawit', (req, res) => {
  const newData = {
    id: id++,
    kebun: req.body.kebun,
    luas: req.body.luas,
    produksi: req.body.produksi
  };
  dataSawit.push(newData);
  res.json(newData);
});

// READ (AMBIL DATA)
app.get('/api/sawit', (req, res) => {
  res.json(dataSawit);
});

app.delete('/api/sawit/:id', (req, res) => {
  dataSawit = dataSawit.filter(d => d.id != req.params.id);
  res.json({ message: 'Data berhasil dihapus' });
});

// JALANKAN SERVER
app.listen(8080, () => {
  console.log('Server berjalan di http://localhost:8080');
});