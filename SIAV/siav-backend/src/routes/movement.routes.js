const express = require("express");
const router = express.Router();
const movementController = require("../controllers/movement.controller");
const verifyToken = require("../middlewares/auth.middleware"); // <-- 1. Importamos el vigilante

// 2. Aplicamos 'verifyToken' antes de cada controlador
router.get("/", verifyToken, movementController.getAllMovements);
router.post("/", verifyToken, movementController.createMovement);

module.exports = router;