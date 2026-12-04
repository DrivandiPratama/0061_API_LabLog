const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createSesiPraktikum,
  getSesiPraktikum,
  updateSesiPraktikum,
  deleteSesiPraktikum
} = require("../controllers/sesiPraktikumController");

// Menambahkan sesi praktikum
router.post("/", verifyToken, createSesiPraktikum);

// Menambahkan sesi praktikum
router.post("/", verifyToken, createSesiPraktikum);

// Menampilkan sesi berdasarkan mata praktikum
router.get("/mata-praktikum/:id_mata_praktikum", verifyToken, getSesiPraktikum);

// Memperbarui sesi praktikum
router.put("/:id", verifyToken, updateSesiPraktikum);

// Menghapus sesi praktikum
router.delete("/:id", verifyToken, deleteSesiPraktikum);

module.exports = router;