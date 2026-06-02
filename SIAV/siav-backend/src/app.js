const express = require("express");
const cors = require("cors");

// 1. Importación de todas las rutas (Incluyendo el nuevo de movimientos)
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes"); 
const productRoutes = require("./routes/product.routes"); 
const movementRoutes = require("./routes/movement.routes"); // <-- Verifica que esté bien escrito

const app = express();

// 2. Middlewares globales
app.use(cors());
app.use(express.json()); 

// 3. Conexión de las rutas con la API
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes); 
app.use("/api/products", productRoutes); 
app.use("/api/movements", movementRoutes); // <-- Conectamos movimientos

// 4. Ruta de prueba inicial
app.get("/", (req, res) => {
    res.json({
        mensaje: "API SIAV funcionando correctamente"
    });
});

// 5. Una única exportación al final
module.exports = app;