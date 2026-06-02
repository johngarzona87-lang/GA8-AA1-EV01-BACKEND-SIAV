const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");

// Ruta para el Registro de Usuarios
router.post("/register", authController.register);

// Ruta para el Inicio de Sesión (Login)
router.post("/login", authController.login); 

module.exports = router;