const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./config/database");
const models = require("./models");
const authRoutes = require("./routes/authRoutes");
const mataPraktikumRoutes = require("./routes/mataPraktikumRoutes");
const sesiPraktikumRoutes = require("./routes/sesiPraktikumRoutes");
const logPraktikumRoutes = require("./routes/logPraktikumRoutes");
const alatBahanRoutes = require("./routes/alatBahanRoutes");
const dokumentasiRoutes = require("./routes/dokumentasiRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/mata-praktikum", mataPraktikumRoutes);
app.use("/api/sesi-praktikum", sesiPraktikumRoutes);
app.use("/api/log-praktikum", logPraktikumRoutes);
app.use("/api/alat-bahan", alatBahanRoutes);
app.use("/api/dokumentasi", dokumentasiRoutes);

// Route pengecekan server
app.get("/", (req, res) => {
    res.json({
        message: "API LabLog berhasil berjalan!"
    });
});

app.get("/api/health", async (req, res) => {
    try {
        await sequelize.authenticate();

        res.status(200).json({
            status: "success",
            message: "API LabLog dan database berjalan dengan baik"
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: "Database tidak dapat terhubung"
        });
    }
});

// Menjalankan server
async function startServer() {
    try {
        await sequelize.authenticate();
        console.log("Database Neon berhasil terhubung!");

        await sequelize.sync();
        console.log("Semua tabel berhasil dibuat!");

        app.listen(PORT, () => {
            console.log(`Server berjalan di http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Koneksi database gagal:", error.message);
    }
}

startServer();
