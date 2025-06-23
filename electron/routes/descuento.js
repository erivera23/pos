const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los descuentos
router.get('/', (req, res) => {
  db.all('SELECT * FROM descuento', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Obtener un solo descuento
router.get('/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM descuento WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// Crear descuento
router.post('/', (req, res) => {
  const { nombre, porcentaje } = req.body;
  db.run(
    'INSERT INTO descuento (nombre, porcentaje) VALUES (?, ?)',
    [nombre, porcentaje],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Actualizar descuento
router.put('/:id', (req, res) => {
  const { nombre, porcentaje } = req.body;
  const id = req.params.id;
  db.run(
    `UPDATE descuento SET nombre = ?, porcentaje = ? WHERE id = ?`,
    [nombre, porcentaje, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

// Eliminar descuento
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM descuento WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;