const express = require('express');
const path = require('path');
const app = express();
const PORT = 3001; // ⚠️ distinto al backend

// Servir archivos estáticos desde la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🌐 Servidor frontend corriendo en http://localhost:${PORT}`);
});
