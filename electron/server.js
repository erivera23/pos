const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const PORT = 3000;

const app = express();

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, '../database/pos.sqlite');
const db = new sqlite3.Database(dbPath);

// Ejemplo: obtener productos
app.get('/api/productos', (req, res) => {
  db.all('SELECT * FROM producto', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

//POST Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const query = 'SELECT * FROM usuario WHERE username = "' + username + '" AND password = "'+ password +'";';
  db.get(query, (err, row) => {
    if (err) {
      res.status(500).json({ success: false, error: 'Error del servidor' });
    } else if (row) {
      
      res.json({ success: true, username: row });
    } else {
      res.json({ success: false });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en puerto ${PORT}`);
});
