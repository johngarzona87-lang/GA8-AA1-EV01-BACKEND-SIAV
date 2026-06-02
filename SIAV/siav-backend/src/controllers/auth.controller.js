const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const authController = {};

// REGISTER
authController.register = (req, res) => {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password || !rol) {
        return res.status(400).json({ mensaje: "Todos los campos son obligatorios." });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const user = {
        nombre,
        email,
        password: hashedPassword,
        rol
    };

    User.create(user, (err, result) => {
        if (err) {
            console.log("ERROR MYSQL:", err);
            return res.status(500).json({ error: err });
        }
        res.status(201).json({
            mensaje: "Usuario registrado correctamente"
        });
    });
};

// LOGIN (Corregido y Asegurado)
authController.login = (req, res) => {
    const { email, password } = req.body;

    User.findByEmail(email, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: err });
        }

        if (results.length === 0) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" });
        }

        const user = results[0];

        const validPassword = bcrypt.compareSync(password, user.password);

        if (!validPassword) {
            return res.status(401).json({ mensaje: "Contraseña incorrecta" });
        }

        // Generar token - Usamos respaldo por si process.env.JWT_SECRET está undefined
        const token = jwt.sign(
            { id: user.id, rol: user.rol },
            process.env.JWT_SECRET || "firma_secreta_siav", 
            { expiresIn: "24h" } // Lo dejamos en 24h para que no se te venza rápido probando
        );

        // Esta es la respuesta que DEBE salir en Postman
        res.json({
            mensaje: "Login exitoso",
            token, // <-- AQUÍ VA TU TOKEN MÁGICO
            usuario: {
                id: user.id,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol
            }
        });
    });
};

module.exports = authController;