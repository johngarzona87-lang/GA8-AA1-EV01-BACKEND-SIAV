const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");

// Si están dentro de src/middlewares/, salimos un nivel con "../"
const verifyToken = require("../middlewares/auth.middleware");
const checkRole = require("../middlewares/role.middleware");

// Tu ruta de registro
router.post("/register", verifyToken, checkRole(["admin"]), userController.registerUser);

module.exports = router;