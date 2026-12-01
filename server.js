const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./config/database");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Route pengecekan server
app.get("/", (req, res) => {
    res.json({
        message: "API LabLog berhasil berjalan!"
    });
});

// Menjalankan server
async function startServer() {
    try {
        await sequelize.authenticate();
        console.log("Database Neon berhasil terhubung!");

        app.listen(PORT, () => {
            console.log(`Server berjalan di http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Koneksi database gagal:", error.message);
    }
}

startServer();
