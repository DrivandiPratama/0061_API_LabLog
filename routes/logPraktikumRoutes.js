const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createLogPraktikum,
  getLogPraktikum,
  updateLogPraktikum,
  deleteLogPraktikum
} = require("../controllers/logPraktikumController");

// Menambahkan log praktikum
router.post("/", verifyToken, createLogPraktikum);

// Menampilkan log berdasarkan sesi
router.get("/sesi/:id_sesi", verifyToken, getLogPraktikum);

// Memperbarui log praktikum
router.put("/:id", verifyToken, updateLogPraktikum);

// Menghapus log praktikum
router.delete("/:id", verifyToken, deleteLogPraktikum);

module.exports = router;
