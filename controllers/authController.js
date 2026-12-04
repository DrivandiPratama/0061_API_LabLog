const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { User, RefreshToken } = require("../models");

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


const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validasi input
        if (!email || !password) {
            return res.status(400).json({
                status: "error",
                message: "Email dan password wajib diisi"
            });
        }

        // Cari pengguna berdasarkan email
        const user = await User.findOne({
            where: { email }
        });

        if (!user) {
            return res.status(401).json({
                status: "error",
                message: "Email atau password salah"
            });
        }

        // Verifikasi password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                status: "error",
                message: "Email atau password salah"
            });
        }

        // Membuat Access Token
        const accessToken = jwt.sign(
            {
                id_user: user.id_user,
                role: user.role
            },
            process.env.JWT_ACCESS_SECRET,
            {
                expiresIn: process.env.JWT_ACCESS_EXPIRES
            }
        );

        // Membuat Refresh Token
        const refreshToken = jwt.sign(
            {
                id_user: user.id_user
            },
            process.env.JWT_REFRESH_SECRET,
            {
                expiresIn: process.env.JWT_REFRESH_EXPIRES
            }
        );

        // Hash Refresh Token sebelum disimpan
        const tokenHash = crypto
            .createHash("sha256")
            .update(refreshToken)
            .digest("hex");

        // Simpan Refresh Token ke database
        const decodedToken = jwt.decode(refreshToken);

        await RefreshToken.create({
            id_user: user.id_user,
            token_hash: tokenHash,
            expires_at: new Date(decodedToken.exp * 1000)
        });


        return res.status(200).json({
            status: "success",
            message: "Login berhasil",
            data: {
                id_user: user.id_user,
                nama: user.nama,
                email: user.email,
                role: user.role,
                accessToken,
                refreshToken
            }
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            status: "error",
            message: "Terjadi kesalahan pada server"
        });
    }
};

const refresh = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({
                message: "Refresh token tidak ditemukan"
            });
        }

        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        const tokenHash = crypto
            .createHash("sha256")
            .update(refreshToken)
            .digest("hex");

        const storedToken = await RefreshToken.findOne({
            where: {
                id_user: decoded.id_user,
                token_hash: tokenHash,
                revoked_at: null
            }
        });

        if (!storedToken || storedToken.expires_at < new Date()) {
            return res.status(401).json({
                message: "Refresh token tidak valid atau sudah kedaluwarsa"
            });
        }

        const accessToken = jwt.sign(
            {
                id_user: decoded.id_user
            },
            process.env.JWT_ACCESS_SECRET,
            {
                expiresIn: process.env.JWT_ACCESS_EXPIRES
            }
        );

        return res.status(200).json({
            message: "Access token berhasil diperbarui",
            accessToken
        });

    } catch (error) {
        return res.status(401).json({
            message: "Refresh token tidak valid atau sudah kedaluwarsa"
        });
    }
};

const logout = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({
                message: "Refresh token tidak ditemukan"
            });
        }

        const tokenHash = crypto
            .createHash("sha256")
            .update(refreshToken)
            .digest("hex");

        const storedToken = await RefreshToken.findOne({
            where: {
                token_hash: tokenHash,
                revoked_at: null
            }
        });

        if (!storedToken) {
            return res.status(404).json({
                message: "Refresh token tidak ditemukan"
            });
        }

        await storedToken.update({
            revoked_at: new Date()
        });

        return res.status(200).json({
            message: "Logout berhasil"
        });

        } catch (error) {
        console.error("Logout error:", error);

        return res.status(500).json({
            message: "Terjadi kesalahan saat logout"
        });
    }
};

// GET PROFILE
const getProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id_user, {
            attributes: ["id_user", "nama", "email", "role"]
        });

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "Pengguna tidak ditemukan"
            });
        }

        return res.status(200).json({
            status: "success",
            message: "Profil berhasil ditampilkan",
            data: user
        });

    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            status: "error",
            message: "Gagal menampilkan profil"
        });
    }
};

// UPDATE PROFILE
const updateProfile = async (req, res) => {
    try {
        const { nama } = req.body;

        if (!nama || !nama.trim()) {
            return res.status(400).json({
                status: "error",
                message: "Nama wajib diisi"
            });
        }

        const user = await User.findByPk(req.user.id_user);

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "Pengguna tidak ditemukan"
            });
        }

        await user.update({
            nama: nama.trim()
        });

        return res.status(200).json({
            status: "success",
            message: "Profil berhasil diperbarui",
            data: {
                id_user: user.id_user,
                nama: user.nama,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Update profile error:", error);

        return res.status(500).json({
            status: "error",
            message: "Gagal memperbarui profil"
        });
    }
};

module.exports = { register, login, refresh, logout, getProfile, updateProfile };