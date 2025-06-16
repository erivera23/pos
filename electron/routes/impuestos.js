const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los impuestos
router.get('/', (req, res) => {
  db.all('SELECT * FROM impuesto', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Crear un nuevo impuesto
router.post('/', (req, res) => {
  const { nombre, porcentaje } = req.body;
  const stmt = `INSERT INTO impuesto (nombre, porcentaje) VALUES (?, ?)`;
  db.run(stmt, [nombre, porcentaje], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID, nombre, porcentaje });
  });
});

// Actualizar un impuesto existente
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { nombre, porcentaje } = req.body;
  const stmt = `UPDATE impuesto SET nombre = ?, porcentaje = ? WHERE id = ?`;
  db.run(stmt, [nombre, porcentaje, id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: parseInt(id), nombre, porcentaje });
  });
});


// Eliminar un impuesto
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM impuesto WHERE id = ?`, [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(204).send();
  });
});

module.exports = router;
