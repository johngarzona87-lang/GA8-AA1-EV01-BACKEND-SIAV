const Product = require("../models/product.model");

// 1. OBTENER TODOS LOS PRODUCTOS (Con sistema de alertas automático)
exports.getAllProducts = (req, res) => {
    Product.getAll((err, products) => {
        if (err) {
            console.error("Error al obtener productos:", err);
            return res.status(500).json({ ok: false, msg: "Error en el servidor" });
        }

        // Mapeamos cada producto para calcular su nivel de alerta en tiempo real
        const productosConAlertas = products.map(prod => {
            let alerta = "OK"; // Estado saludable por defecto
            
            if (prod.stock <= prod.stock_minimo) {
                alerta = "STOCK_BAJO";
            } else if (prod.stock >= prod.stock_maximo) {
                alerta = "SOBRESTOCK";
            }

            return {
                ...prod,
                alerta // Se añade la propiedad de alerta para que React la use visualmente
            };
        });

        res.status(200).json({ ok: true, products: productosConAlertas });
    });
};

// 2. CREAR UN PRODUCTO (Unificado y validado)
exports.createProduct = (req, res) => {
    const { nombre, descripcion, precio, stock, stock_minimo, stock_maximo } = req.body;

    // Validación campos obligatorios
    if (!nombre || precio === undefined || stock === undefined) {
        return res.status(400).json({ ok: false, msg: "Nombre, precio y stock son obligatorios." });
    }
    
    // Validación de valores lógicos
    if (precio < 0 || stock < 0) {
        return res.status(400).json({ ok: false, msg: "El precio y el stock no pueden ser negativos." });
    }

    // Un solo objeto con todos los atributos necesarios para el nuevo modelo
    const newProduct = { 
        nombre, 
        descripcion, 
        precio, 
        stock, 
        stock_minimo: stock_minimo !== undefined ? stock_minimo : 0, 
        stock_maximo: stock_maximo !== undefined ? stock_maximo : 100 
    };

    Product.create(newProduct, (err, result) => {
        if (err) {
            console.error("Error al crear producto:", err);
            return res.status(500).json({ ok: false, msg: "Error al guardar el producto" });
        }
        res.status(201).json({
            ok: true,
            msg: "Producto creado correctamente con niveles de alerta",
            productId: result.insertId
        });
    });
};

// 3. ACTUALIZAR UN PRODUCTO (Adaptado con mínimos y máximos)
exports.updateProduct = (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, stock_minimo, stock_maximo } = req.body;

    if (!nombre || precio === undefined || stock === undefined) {
        return res.status(400).json({ ok: false, msg: "Campos obligatorios faltantes." });
    }

    const updatedProduct = { 
        nombre, 
        descripcion, 
        precio, 
        stock,
        stock_minimo: stock_minimo !== undefined ? stock_minimo : 0,
        stock_maximo: stock_maximo !== undefined ? stock_maximo : 100
    };

    Product.update(id, updatedProduct, (err, result) => {
        if (err) {
            console.error("Error al actualizar producto:", err);
            return res.status(500).json({ ok: false, msg: "Error al actualizar el producto" });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ ok: false, msg: "Producto no encontrado" });
        }

        res.status(200).json({ ok: true, msg: "Producto actualizado correctamente" });
    });
};

// 4. ELIMINAR UN PRODUCTO
exports.deleteProduct = (req, res) => {
    const { id } = req.params;

    Product.delete(id, (err, result) => {
        if (err) {
            console.error("Error al eliminar producto:", err);
            return res.status(500).json({ ok: false, msg: "Error al eliminar el producto" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ ok: false, msg: "Producto no encontrado" });
        }

        res.status(200).json({ ok: true, msg: "Producto eliminado correctamente" });
    });
};