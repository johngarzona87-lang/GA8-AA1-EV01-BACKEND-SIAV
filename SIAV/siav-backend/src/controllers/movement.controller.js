const Movement = require("../models/movement.model");
const Product = require("../models/product.model");

// OBTENER HISTORIAL DE MOVIMIENTOS
exports.getAllMovements = (req, res) => {
    Movement.getAll((err, movements) => {
        if (err) {
            console.error("Error al obtener movimientos:", err);
            return res.status(500).json({ ok: false, msg: "Error en el servidor" });
        }
        res.status(200).json({ ok: true, movements });
    });
};

// REGISTRAR ENTRADA O SALIDA
exports.createMovement = (req, res) => {
    const { producto_id, tipo, cantidad } = req.body;

    // 1. Validaciones básicas
    if (!producto_id || !tipo || !cantidad) {
        return res.status(400).json({ ok: false, msg: "producto_id, tipo y cantidad son obligatorios." });
    }

    if (tipo !== 'entrada' && tipo !== 'salida') {
        return res.status(400).json({ ok: false, msg: "El tipo de movimiento debe ser 'entrada' o 'salida'." });
    }

    if (cantidad <= 0) {
        return res.status(400).json({ ok: false, msg: "La cantidad debe ser mayor a cero." });
    }

    // 2. Validación académica crucial: Verificar stock antes de vender (salida)
    Product.getById(producto_id, (err, products) => {
        if (err) return res.status(500).json({ ok: false, msg: "Error en el servidor" });
        
        if (products.length === 0) {
            return res.status(404).json({ ok: false, msg: "El producto no existe." });
        }

        const productoActivo = products[0];

        // Si es una salida, revisamos que tengamos suficiente mercancía
        if (tipo === 'salida' && productoActivo.stock < cantidad) {
            return res.status(400).json({
                ok: false,
                msg: `Stock insuficiente. Intentas retirar ${cantidad} unidades, pero solo hay ${productoActivo.stock} en stock.`
            });
        }

        // 3. Si pasa los filtros, guardamos el movimiento
        const newMovement = { producto_id, tipo, cantidad };

        Movement.create(newMovement, (errMov, result) => {
            if (errMov) {
                console.error("Error al procesar movimiento:", errMov);
                return res.status(500).json({ ok: false, msg: "Error al registrar el movimiento." });
            }

            res.status(201).json({
                ok: true,
                msg: `Movimiento de ${tipo} registrado correctamente. Stock actualizado.`
            });
        });
    });
};