const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const register = async (req, res) => {
    try {
        const { nama, email, password, confirmPassword } = req.body;

        // Validasi input
        if (!nama || !email || !password || !confirmPassword) {
            return res.status(400).json({
                status: "error",
                message: "Semua field wajib diisi"
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                status: "error",
                message: "Konfirmasi password tidak cocok"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                status: "error",
                message: "Password minimal 8 karakter"
            });
        }

        // Periksa email
        const existingUser = await User.findOne({
            where: { email }
        });

        if (existingUser) {
            return res.status(409).json({
                status: "error",
                message: "Email sudah terdaftar"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Simpan pengguna
        const newUser = await User.create({
            nama,
            email,
            password: hashedPassword,
            role: "Mahasiswa"
        });

        return res.status(201).json({
            status: "success",
            message: "Registrasi berhasil",
            data: {
                id_user: newUser.id_user,
                nama: newUser.nama,
                email: newUser.email,
                role: newUser.role
            }
        });

    } catch (error) {
        console.error("Register error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Terjadi kesalahan pada server"
        });
    }
};

module.exports = { register };
