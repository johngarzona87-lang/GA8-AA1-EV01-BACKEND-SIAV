const app = require("./app"); // Importamos la configuración de app.js
require("dotenv").config();

// Conexión a la Base de Datos
require("./config/db");

// Configuración del Puerto
const PORT = process.env.PORT || 3000;

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});