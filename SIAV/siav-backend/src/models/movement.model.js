const db = require("../config/db");

const Movement = {};

// 1. Obtener todo el historial de movimientos (con nombre del producto incluido)
Movement.getAll = (callback) => {
    const sql = `
        SELECT m.*, p.nombre AS producto_nombre 
        FROM movimientos m
        JOIN productos p ON m.producto_id = p.id
        ORDER BY m.fecha DESC
    `;
    db.query(sql, callback);
};

// 2. Registrar un movimiento y actualizar el stock en una sola transacción
Movement.create = (newMovement, callback) => {
    // Primero: Insertamos el registro en la tabla movimientos
    const sqlInsert = "INSERT INTO movimientos (producto_id, tipo, cantidad) VALUES (?, ?, ?)";
    
    db.query(sqlInsert, [newMovement.producto_id, newMovement.tipo, newMovement.cantidad], (err, result) => {
        if (err) return callback(err, null);

        // Segundo: Dependiendo de si es 'entrada' o 'salida', calculamos el cambio de stock
        // Si es entrada sumamos, si es salida restamos
        const cantidadCambio = newMovement.tipo === 'entrada' ? newMovement.cantidad : -newMovement.cantidad;
        
        const sqlUpdateStock = "UPDATE productos SET stock = stock + ? WHERE id = ?";
        
        db.query(sqlUpdateStock, [cantidadCambio, newMovement.producto_id], (errUpdate) => {
            if (errUpdate) return callback(errUpdate, null);
            
            // Si ambas consultas salieron bien, devolvemos el éxito
            callback(null, result);
        });
    });
};

module.exports = Movement;