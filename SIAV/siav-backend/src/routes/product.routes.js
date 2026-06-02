const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const verifyToken = require("../middlewares/auth.middleware");
const checkRole = require("../middlewares/role.middleware");

// CUALQUIERA (Público)
router.get("/", productController.getAllProducts);

// ACCESO PARA: admin y vendedor
router.post("/", verifyToken, checkRole(["admin", "vendedor"]), productController.createProduct);
router.put("/:id", verifyToken, checkRole(["admin", "vendedor"]), productController.updateProduct);
router.delete("/:id", verifyToken, checkRole(["admin", "vendedor"]), productController.deleteProduct);

module.exports = router;