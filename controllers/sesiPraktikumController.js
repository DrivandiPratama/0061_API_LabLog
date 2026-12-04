const { SesiPraktikum, MataPraktikum } = require("../models");

const createSesiPraktikum = async (req, res) => {
  try {
    const { id_mata_praktikum, judul_sesi, tanggal, pertemuan, deskripsi } = req.body;

    if (!id_mata_praktikum || !judul_sesi) {
      return res.status(400).json({
        status: "error",
        message: "Mata praktikum dan judul sesi wajib diisi"
      });
    }

    const mataPraktikum = await MataPraktikum.findOne({
      where: {
        id_mata_praktikum,
        id_user: req.user.id_user
      }
    });

    if (!mataPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Mata praktikum tidak ditemukan"
      });
    }

    const sesiPraktikum = await SesiPraktikum.create({
      id_mata_praktikum,
      judul_sesi,
      tanggal,
      pertemuan,
      deskripsi
    });

    return res.status(201).json({
      status: "success",
      message: "Sesi praktikum berhasil ditambahkan",
      data: sesiPraktikum
    });

  } catch (error) {
    console.error("Create Sesi Praktikum error:", error);

    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

const getSesiPraktikum = async (req, res) => {
  try {
    const { id_mata_praktikum } = req.params;

    const mataPraktikum = await MataPraktikum.findOne({
      where: {
        id_mata_praktikum,
        id_user: req.user.id_user
      }
    });

    if (!mataPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Mata praktikum tidak ditemukan"
      });
    }

    const sesiPraktikum = await SesiPraktikum.findAll({
      where: {
        id_mata_praktikum
      }
    });

    return res.status(200).json({
      status: "success",
      message: "Data sesi praktikum berhasil ditampilkan",
      data: sesiPraktikum
    });

  } catch (error) {
    console.error("Get Sesi Praktikum error:", error);

    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

module.exports = {
  createSesiPraktikum,
  getSesiPraktikum
}; 