const express = require('express');
const multer = require('multer');
const path = require("path");
const router = express.Router();
const db = require('../db');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, 'logo_' + Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// Obtener los datos de la empresa (solo 1)
router.get('/', (req, res) => {
  db.get('SELECT * FROM empresa LIMIT 1', [], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// Crear empresa
router.post('/', upload.single('logo'), (req, res) => {
  const { nombre, telefono, direccion } = req.body;
  const logoPath = req.file ? req.file.path : '';

  db.run(
    `INSERT INTO empresa (nombre, telefono, direccion, logo) VALUES (?, ?, ?, ?)`,
    [nombre, telefono, direccion, logoPath],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// Actualizar empresa
router.put('/:id', upload.single('logo'), (req, res) => {
  const { nombre, telefono, direccion } = req.body;
  const id = req.params.id;
  const logoPath = req.file ? req.file.path : null;

  const sql = logoPath
    ? `UPDATE empresa SET nombre = ?, telefono = ?, direccion = ?, logo = ? WHERE id = ?`
    : `UPDATE empresa SET nombre = ?, telefono = ?, direccion = ? WHERE id = ?`;

  const params = logoPath
    ? [nombre, telefono, direccion, logoPath, id]
    : [nombre, telefono, direccion, id];

  db.run(sql, params, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// Eliminar empresa (poco común, pero útil si lo querés)
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM empresa WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

module.exports = router;
