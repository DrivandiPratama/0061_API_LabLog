const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");

const { register, login, refresh, logout } = require("../controllers/authController");

// Route Register
router.post("/register", register);

// Route Login
router.post("/login", login);

// Route Refresh Token
router.post("/refresh", refresh);

// Route Logout
router.post("/logout", logout);

// Route untuk mengecek pengguna yang sedang login
router.get("/profile", verifyToken, (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Token valid, pengguna berhasil diverifikasi",
        data: {
            id_user: req.user.id_user,
            role: req.user.role
        }
    });
});

module.exports = router;