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

//POST Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const query = 'SELECT * FROM usuario WHERE username = "' + username + '" AND password = "'+ password +'";';
  db.get(query, (err, row) => {
    if (err) {
      res.status(500).json({ success: false, error: 'Error del servidor' });
    } else if (row) {
      const rolLimpio = row.rol.replace(/"/g, '').trim();
      res.json({ success: true,  usuario: {
                                            id: row.id,
                                            username: row.username,
                                            rol: rolLimpio,
                                            nombre: row.nombre
                                          }});
    } else {
      res.json({ success: false });
    }
  });
});

//GET CATEGORIAS
app.get('/categorias', (req, res) => {
  db.all('SELECT * FROM categoria_producto', [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

//CREATE CATEGORIA
app.post('/categorias', (req, res) => {
  const { nombre } = req.body;
  db.run(
    'INSERT INTO categoria_producto (nombre) VALUES (?)',
    [nombre],
    function (err) {
      if (err) return res.status(500).send(err.message);
      res.json({ id: this.lastID });
    }
  );
});

//UPDATE CATEGORIA
app.put('/categorias/:id', (req, res) => {
  const { nombre } = req.body;
  db.run(
    'UPDATE categoria_producto SET nombre = ? WHERE id = ?',
    [nombre, req.params.id],
    function (err) {
      if (err) return res.status(500).send(err.message);
      res.status(200).json({ message: 'Actualizado correctamente' });
    }
  );
});

//DELETE CATEGORIA
app.delete('/categorias/:id', (req, res) => {
  db.run('DELETE FROM categoria_producto WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).send(err.message);
    res.sendStatus(200);
  });
});

const impuestosRoutes = require('./routes/impuestos');
app.use('/impuestos', impuestosRoutes);

app.use('/productos', require('./routes/productos'));
app.use('/clientes', require('./routes/clientes'));
app.use('/metodopago', require('./routes/metodopago'));
app.use('/empresa', require('./routes/empresa'));
app.use('/uploads', express.static('uploads'));
app.use('/data', require('./routes/fiscal'));
app.use('/descuentos', require('./routes/descuento'));

app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en puerto ${PORT}`);
});
