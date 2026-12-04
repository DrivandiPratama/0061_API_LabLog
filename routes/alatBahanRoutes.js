const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  createAlatBahan,
  getAlatBahan,
  updateAlatBahan,
  deleteAlatBahan
} = require("../controllers/alatBahanController");

router.post("/", verifyToken, createAlatBahan);
router.get("/sesi/:id_sesi", verifyToken, getAlatBahan);
router.put("/:id", verifyToken, updateAlatBahan);
router.delete("/:id", verifyToken, deleteAlatBahan);

module.exports = router;
