const db = require("../config/db");

const Product = {};

// 1. Obtener todos los productos
Product.getAll = (callback) => {
    const sql = "SELECT * FROM productos";
    db.query(sql, callback);
};

// 2. Buscar un producto por su ID
Product.getById = (id, callback) => {
    const sql = "SELECT * FROM productos WHERE id = ?";
    db.query(sql, [id], callback);
};

// 3. Crear un nuevo producto
Product.create = (newProduct, callback) => {
    const sql = `
        INSERT INTO productos (nombre, descripcion, precio, stock, stock_minimo, stock_maximo) 
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    db.query(
        sql, 
        [
            newProduct.nombre, 
            newProduct.descripcion, 
            newProduct.precio, 
            newProduct.stock,
            newProduct.stock_minimo,
            newProduct.stock_maximo
        ], 
        callback
    );
};

// 4. Actualizar un producto existente
Product.update = (id, product, callback) => {
    const sql = `
        UPDATE productos 
        SET nombre = ?, descripcion = ?, precio = ?, stock = ?, stock_minimo = ?, stock_maximo = ? 
        WHERE id = ?
    `;
    db.query(
        sql, 
        [
            product.nombre, 
            product.descripcion, 
            product.precio, 
            product.stock, 
            product.stock_minimo,
            product.stock_maximo,
            id
        ], 
        callback
    );
};

// 5. Eliminar un producto
Product.delete = (id, callback) => {
    const sql = "DELETE FROM productos WHERE id = ?";
    db.query(sql, [id], callback);
};

module.exports = Product;