const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createDokumentasi,
  getDokumentasi,
  updateDokumentasi,
  deleteDokumentasi
} = require("../controllers/dokumentasiController");

router.post("/", verifyToken, createDokumentasi);
router.get("/log/:id_log", verifyToken, getDokumentasi);
router.put("/:id", verifyToken, updateDokumentasi);
router.delete("/:id", verifyToken, deleteDokumentasi);

module.exports = router;