const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    try {
        // Mengambil token dari header Authorization
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                status: "error",
                message: "Token tidak ditemukan"
            });
        }

        const token = authHeader.split(" ")[1];

        // Memverifikasi Access Token
        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        );

        // Menyimpan data pengguna ke request
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            status: "error",
            message: "Token tidak valid atau sudah kedaluwarsa"
        });
    }
};

module.exports = verifyToken;
