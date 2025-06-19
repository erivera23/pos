const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los métodos de pago
router.get('/', (req, res) => {
  db.all('SELECT * FROM metodo_pago', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Crear nuevo método de pago
router.post('/', (req, res) => {
  const { nombre } = req.body;
  db.run(
    'INSERT INTO metodo_pago (nombre) VALUES (?)',
    [nombre],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Actualizar método de pago
router.put('/:id', (req, res) => {
  const { nombre } = req.body;
  const id = req.params.id;
  db.run(
    'UPDATE metodo_pago SET nombre = ? WHERE id = ?',
    [nombre, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

// Eliminar método de pago
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM metodo_pago WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});


module.exports = router;