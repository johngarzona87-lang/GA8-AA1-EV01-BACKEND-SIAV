const db = require("../config/db");

const User = {};

// Buscar usuario por email
User.findByEmail = (email, callback) => {

    const sql = "SELECT * FROM usuarios WHERE email = ?";

    db.query(sql, [email], callback);

};

// Crear usuario
User.create = (user, callback) => {

    const sql = `
        INSERT INTO usuarios(nombre, email, password, rol)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [user.nombre, user.email, user.password, user.rol],
        callback
    );

};

module.exports = User;