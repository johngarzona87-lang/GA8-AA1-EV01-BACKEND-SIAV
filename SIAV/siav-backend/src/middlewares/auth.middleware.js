const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    // 1. Obtener el token de la cabecera 'Authorization'
    const authHeader = req.headers["authorization"];
    
    // El token suele venir como "Bearer INf8392h...", así que lo separamos
    const token = authHeader && authHeader.split(" ")[1];

    // 2. Si no viene ningún token, denegamos el acceso inmediatamente
    if (!token) {
        return res.status(401).json({
            ok: false,
            msg: "Acceso denegado. No se proporcionó un token de autenticación."
        });
    }

    try {
        // 3. Verificar el token usando la clave secreta de tu archivo .env
        const verified = jwt.verify(token, process.env.JWT_SECRET || "firma_secreta_siav");
        
        // Guardamos los datos del usuario verificado en el objeto 'req' para que el controlador los use si quiere
        req.user = verified;
        
        // ¡Todo bien! Le decimos a Node.js que continúe al controlador
        next(); 
    } catch (error) {
        console.error("Error al verificar token:", error);
        return res.status(403).json({
            ok: false,
            msg: "Token inválido o expirado. Acceso no autorizado."
        });
    }
};

module.exports = verifyToken;