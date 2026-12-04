
const {
  LogPraktikum,
  SesiPraktikum,
  MataPraktikum
} = require("../models");

// CREATE
const createLogPraktikum = async (req, res) => {
  try {
    const {
      id_sesi,
      judul_kegiatan,
      tujuan,
      langkah_kerja,
      hasil_pengamatan,
      kesimpulan
    } = req.body;

    if (!id_sesi || !judul_kegiatan) {
      return res.status(400).json({
        status: "error",
        message: "Sesi dan judul kegiatan wajib diisi"
      });
    }

    const sesi = await SesiPraktikum.findByPk(id_sesi);

    if (!sesi) {
      return res.status(404).json({
        status: "error",
        message: "Sesi praktikum tidak ditemukan"
      });
    }

    const mataPraktikum = await MataPraktikum.findOne({
      where: {
        id_mata_praktikum: sesi.id_mata_praktikum,
        id_user: req.user.id_user
      }
    });

    if (!mataPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Sesi praktikum tidak ditemukan"
      });
    }

    const logPraktikum = await LogPraktikum.create({
      id_sesi,
      judul_kegiatan,
      tujuan,
      langkah_kerja,
      hasil_pengamatan,
      kesimpulan
    });

    return res.status(201).json({
      status: "success",
      message: "Log praktikum berhasil ditambahkan",
      data: logPraktikum
    });

  } catch (error) {
    console.error("Create Log Praktikum error:", error);
    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

// READ
const getLogPraktikum = async (req, res) => {
  try {
    const { id_sesi } = req.params;

    const sesi = await SesiPraktikum.findByPk(id_sesi);

    if (!sesi) {
      return res.status(404).json({
        status: "error",
        message: "Sesi praktikum tidak ditemukan"
      });
    }

    const mataPraktikum = await MataPraktikum.findOne({
      where: {
        id_mata_praktikum: sesi.id_mata_praktikum,
        id_user: req.user.id_user
      }
    });

    if (!mataPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Sesi praktikum tidak ditemukan"
      });
    }

    const logPraktikum = await LogPraktikum.findAll({
      where: { id_sesi }
    });

    return res.status(200).json({
      status: "success",
      message: "Data log praktikum berhasil ditampilkan",
      data: logPraktikum
    });

  } catch (error) {
    console.error("Get Log Praktikum error:", error);
    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

// UPDATE
const updateLogPraktikum = async (req, res) => {
  try {
    const { id } = req.params;

    const logPraktikum = await LogPraktikum.findByPk(id);

    if (!logPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Log praktikum tidak ditemukan"
      });
    }

    const sesi = await SesiPraktikum.findByPk(logPraktikum.id_sesi);

    if (!sesi) {
      return res.status(404).json({
        status: "error",
        message: "Sesi praktikum tidak ditemukan"
      });
    }

    const mataPraktikum = await MataPraktikum.findOne({
      where: {
        id_mata_praktikum: sesi.id_mata_praktikum,
        id_user: req.user.id_user
      }
    });

    if (!mataPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Log praktikum tidak ditemukan"
      });
    }

    await logPraktikum.update({
      judul_kegiatan: req.body.judul_kegiatan,
      tujuan: req.body.tujuan,
      langkah_kerja: req.body.langkah_kerja,
      hasil_pengamatan: req.body.hasil_pengamatan,
      kesimpulan: req.body.kesimpulan
    });

    return res.status(200).json({
      status: "success",
      message: "Log praktikum berhasil diperbarui",
      data: logPraktikum
    });

  } catch (error) {
    console.error("Update Log Praktikum error:", error);
    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

// DELETE
const deleteLogPraktikum = async (req, res) => {
  try {
    const { id } = req.params;

    const logPraktikum = await LogPraktikum.findByPk(id);

    if (!logPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Log praktikum tidak ditemukan"
      });
    }

    const sesi = await SesiPraktikum.findByPk(logPraktikum.id_sesi);

    if (!sesi) {
      return res.status(404).json({
        status: "error",
        message: "Sesi praktikum tidak ditemukan"
      });
    }

    const mataPraktikum = await MataPraktikum.findOne({
      where: {
        id_mata_praktikum: sesi.id_mata_praktikum,
        id_user: req.user.id_user
      }
    });

    if (!mataPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Log praktikum tidak ditemukan"
      });
    }

    await logPraktikum.destroy();

    return res.status(200).json({
      status: "success",
      message: "Log praktikum berhasil dihapus"
    });

  } catch (error) {
    console.error("Delete Log Praktikum error:", error);
    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

module.exports = {
  createLogPraktikum,
  getLogPraktikum,
  updateLogPraktikum,
  deleteLogPraktikum
};
