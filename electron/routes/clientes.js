const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los clientes
router.get('/', (req, res) => {
  db.all('SELECT * FROM cliente', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Obtener un solo cliente
router.get('/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM cliente WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// Crear cliente
router.post('/', (req, res) => {
  const { nombre, telefono, direccion, id_fiscal, correo } = req.body;
  db.run(
    'INSERT INTO cliente (nombre, telefono, direccion, id_fiscal, correo) VALUES (?, ?, ?, ?, ?)',
    [nombre, telefono, direccion, id_fiscal, correo],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Actualizar cliente
router.put('/:id', (req, res) => {
  const { nombre, telefono, direccion, id_fiscal, correo } = req.body;
  const id = req.params.id;
  db.run(
    `UPDATE cliente SET nombre = ?, id_fiscal = ?, direccion = ?, telefono = ?, correo = ? WHERE id = ?`,
    [nombre, id_fiscal, direccion, telefono, correo, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

// Eliminar cliente
router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM cliente WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;