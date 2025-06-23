const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los productos
router.get('/', (req, res) => {
  db.all(`
    SELECT producto.*, categoria_producto.nombre as categoria_nombre, impuesto.nombre as impuesto_nombre, impuesto.porcentaje as impuesto_porcentaje
    FROM producto
    LEFT JOIN categoria_producto ON producto.categoria_id = categoria_producto.id
    LEFT JOIN impuesto ON producto.impuesto_id = impuesto.id
  `, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Crear producto
router.post('/', (req, res) => {
  const { nombre, descripcion, precio, categoria_id, impuesto_id } = req.body;
  db.run(`
    INSERT INTO producto (nombre, descripcion, precio, categoria_id, impuesto_id)
    VALUES (?, ?, ?, ?, ?)
  `, [nombre, descripcion, precio, categoria_id, impuesto_id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, id: this.lastID });
  });
});

// Actualizar producto
router.put('/:id', (req, res) => {
  const { nombre, descripcion, precio, categoria_id, impuesto_id } = req.body;
  db.run(`
    UPDATE producto SET nombre = ?, descripcion = ?, precio = ?, categoria_id = ?, impuesto_id = ?
    WHERE id = ?
  `, [nombre, descripcion, precio, categoria_id, impuesto_id, req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

// Eliminar producto
router.delete('/:id', (req, res) => {
  db.run(`DELETE FROM producto WHERE id = ?`, [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

module.exports = router;