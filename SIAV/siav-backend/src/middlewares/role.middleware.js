const checkRole = (allowedRoles) => {
    return (req, res, next) => {
        // 1. Verificar si el middleware anterior (verifyToken) guardó al usuario
        if (!req.user) {
            return res.status(500).json({
                ok: false,
                mensaje: "Error de servidor: Se requiere autenticación previa."
            });
        }

        // 2. Extraer el rol del token
        const { rol } = req.user;

        // 3. Evaluar permisos
        if (allowedRoles.includes(rol)) {
            next(); // ¡Avanza al controlador!
        } else {
            return res.status(403).json({
                ok: false,
                mensaje: `Acceso denegado. Tu rol de '${rol}' no tiene permisos para realizar esta acción.`
            });
        }
    };
};

module.exports = checkRole;