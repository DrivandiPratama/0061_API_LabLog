const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const {
  createMataPraktikum,
  getMataPraktikum,
  updateMataPraktikum,
  deleteMataPraktikum
} = require("../controllers/mataPraktikumController");

// Menambahkan mata praktikum
router.post("/", verifyToken, createMataPraktikum);

// Menambahkan mata praktikum
router.post("/", verifyToken, createMataPraktikum);

// Menampilkan daftar mata praktikum
router.get("/", verifyToken, getMataPraktikum);

// Memperbarui mata praktikum
router.put("/:id", verifyToken, updateMataPraktikum);

// Menghapus mata praktikum
router.delete("/:id", verifyToken, deleteMataPraktikum);

module.exports = router;