const express = require('express');
const mysql = require('mysql');
const app = express();

// Credenciales desde variables de entorno (nunca en el código)
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola, mundo seguro' });
});

app.get('/usuario/:id', (req, res) => {
  // ✅ SEGURO: validar la entrada y usar una consulta parametrizada
  const userId = parseInt(req.params.id, 10);
  if (isNaN(userId)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  const query = "SELECT * FROM usuarios WHERE id = ?";
  db.query(query, [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Error de base de datos' });
    res.json(rows);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor en puerto ${PORT}`);
});
