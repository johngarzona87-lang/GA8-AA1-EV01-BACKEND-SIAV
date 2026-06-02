const User = require("../models/user.model");
const bcrypt = require("bcrypt");

// Controlador para registrar un nuevo usuario
exports.registerUser = async (req, res) => {
    const { nombre, email, password, rol } = req.body;

    // 1. Validación académica básica (revisar que no vengan campos vacíos)
    if (!nombre || !email || !password || !rol) {
        return res.status(400).json({
            ok: false,
            msg: "Todos los campos (nombre, email, password, rol) son obligatorios."
        });
    }

    try {
        // 2. Verificar si el usuario ya existe por su email
        User.findByEmail(email, async (err, results) => {
            if (err) {
                console.error("Error al buscar email:", err);
                return res.status(500).json({ ok: false, msg: "Error en el servidor" });
            }

            if (results.length > 0) {
                return res.status(400).json({
                    ok: false,
                    msg: "El correo electrónico ya está registrado."
                });
            }

            // 3. Encriptar la contraseña si el correo está libre
            // El número 10 es el "salt rounds" (nivel de seguridad/complejidad)
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            // 4. Crear el objeto con los datos listos para el modelo
            const newUser = {
                nombre,
                email,
                password: hashedPassword, // Guardamos la contraseña encriptada
                rol
            };

            // 5. Llamar al modelo para insertar en la base de datos
            User.create(newUser, (err, result) => {
                if (err) {
                    console.error("Error al crear usuario:", err);
                    return res.status(500).json({ ok: false, msg: "Error al guardar el usuario" });
                }

                // Respuesta exitosa
                res.status(201).json({
                    ok: true,
                    msg: "Usuario registrado correctamente",
                    userId: result.insertId // MySQL nos devuelve automáticamente el ID creado
                });
            });
        });

    } catch (error) {
        console.error("Error en el proceso de registro:", error);
        res.status(500).json({ ok: false, msg: "Error inesperado en el servidor" });
    }
};