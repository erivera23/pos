const express = require('express');
const router = express.Router();
const db = require('../db'); // tu conexión a SQLite

// Obtener información fiscal
router.get('/', (req, res) => {
  db.get('SELECT * FROM informacion_fiscal LIMIT 1', [], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row || {});
  });
});

// Crear información fiscal
router.post('/', (req, res) => {
  const data = req.body;
  const query = `
    INSERT INTO informacion_fiscal (
      rtn, nombre_legal, nombre_comercial, direccion_fiscal,
      telefono, correo, regimen, obligado_factura_electronica,
      cai, prefijo, rango_inicial, rango_final,
      ultimo_numero_utilizado, fecha_autorizacion, fecha_vencimiento
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [
    data.rtn, data.nombre_legal, data.nombre_comercial, data.direccion_fiscal,
    data.telefono, data.correo, data.regimen, data.obligado_factura_electronica,
    data.cai, data.prefijo, data.rango_inicial, data.rango_final,
    data.ultimo_numero_utilizado, data.fecha_autorizacion, data.fecha_vencimiento
  ], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, id: this.lastID });
  });
});

// Actualizar información fiscal
router.put('/:id', (req, res) => {
  const data = req.body;
  const query = `
    UPDATE informacion_fiscal SET
      rtn = ?, nombre_legal = ?, nombre_comercial = ?, direccion_fiscal = ?,
      telefono = ?, correo = ?, regimen = ?, obligado_factura_electronica = ?,
      cai = ?, prefijo = ?, rango_inicial = ?, rango_final = ?,
      ultimo_numero_utilizado = ?, fecha_autorizacion = ?, fecha_vencimiento = ?
    WHERE id = ?
  `;

  db.run(query, [
    data.rtn, data.nombre_legal, data.nombre_comercial, data.direccion_fiscal,
    data.telefono, data.correo, data.regimen, data.obligado_factura_electronica,
    data.cai, data.prefijo, data.rango_inicial, data.rango_final,
    data.ultimo_numero_utilizado, data.fecha_autorizacion, data.fecha_vencimiento,
    req.params.id
  ], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

module.exports = router;
