const { Op } = require("sequelize");

const {
  Dokumentasi,
  LogPraktikum,
  SesiPraktikum,
  MataPraktikum
} = require("../models");

// Fungsi untuk mengecek kepemilikan log praktikum
const cekKepemilikanLog = async (id_log, id_user) => {
  const log = await LogPraktikum.findByPk(id_log);
  if (!log) return false;

  const sesi = await SesiPraktikum.findByPk(log.id_sesi);
  if (!sesi) return false;

  const mataPraktikum = await MataPraktikum.findOne({
    where: {
      id_mata_praktikum: sesi.id_mata_praktikum,
      id_user
    }
  });

  return mataPraktikum ? true : false;
};

// CREATE
const createDokumentasi = async (req, res) => {
  try {
    const {
      id_log,
      judul,
      nama_file,
      lokasi_file,
      tanggal_upload
    } = req.body;

    if (!id_log || !judul || !nama_file || !lokasi_file) {
      return res.status(400).json({
        status: "error",
        message: "Log, judul, nama file, dan lokasi file wajib diisi"
      });
    }

    const logValid = await cekKepemilikanLog(
      id_log,
      req.user.id_user
    );

    if (!logValid) {
      return res.status(404).json({
        status: "error",
        message: "Log praktikum tidak ditemukan"
      });
    }

    const dokumentasi = await Dokumentasi.create({
      id_log,
      judul,
      nama_file,
      lokasi_file,
      tanggal_upload
    });

    return res.status(201).json({
      status: "success",
      message: "Dokumentasi berhasil ditambahkan",
      data: dokumentasi
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menambahkan dokumentasi"
    });
  }
};

// READ
const getDokumentasi = async (req, res) => {
  try {
    const { id_log } = req.params;

    const logValid = await cekKepemilikanLog(
      id_log,
      req.user.id_user
    );

    if (!logValid) {
      return res.status(404).json({
        status: "error",
        message: "Log praktikum tidak ditemukan"
      });
    }

    const dokumentasi = await Dokumentasi.findAll({
      where: { id_log }
    });

    return res.status(200).json({
      status: "success",
      message: "Data dokumentasi berhasil ditampilkan",
      data: dokumentasi
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menampilkan dokumentasi"
    });
  }
};

// UPDATE
const updateDokumentasi = async (req, res) => {
  try {
    const { id } = req.params;

    const dokumentasi = await Dokumentasi.findByPk(id);

    if (!dokumentasi) {
      return res.status(404).json({
        status: "error",
        message: "Dokumentasi tidak ditemukan"
      });
    }

    const logValid = await cekKepemilikanLog(
      dokumentasi.id_log,
      req.user.id_user
    );

    if (!logValid) {
      return res.status(404).json({
        status: "error",
        message: "Dokumentasi tidak ditemukan"
      });
    }

    await dokumentasi.update({
      judul: req.body.judul,
      nama_file: req.body.nama_file,
      lokasi_file: req.body.lokasi_file,
      tanggal_upload: req.body.tanggal_upload
    });

    return res.status(200).json({
      status: "success",
      message: "Dokumentasi berhasil diperbarui",
      data: dokumentasi
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal memperbarui dokumentasi"
    });
  }
};

// SEARCH BERDASARKAN JUDUL
const searchDokumentasi = async (req, res) => {
  try {
    const { judul } = req.query;

    if (!judul || !judul.trim()) {
      return res.status(400).json({
        status: "error",
        message: "Judul pencarian wajib diisi"
      });
    }

    const hasilPencarian = await Dokumentasi.findAll({
      where: {
        judul: {
          [Op.iLike]: `%${judul.trim()}%`
        }
      }
    });

    // Filter agar hanya dokumentasi milik pengguna yang login
    const hasilMilikUser = await Promise.all(
      hasilPencarian.map(async (item) => {
        const valid = await cekKepemilikanLog(
          item.id_log,
          req.user.id_user
        );

        return valid ? item : null;
      })
    );

    const dokumentasi = hasilMilikUser.filter(Boolean);

    return res.status(200).json({
      status: "success",
      message: "Hasil pencarian dokumentasi berhasil ditampilkan",
      data: dokumentasi
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal mencari dokumentasi"
    });
  }
};

// DELETE
const deleteDokumentasi = async (req, res) => {
  try {
    const { id } = req.params;

    const dokumentasi = await Dokumentasi.findByPk(id);

    if (!dokumentasi) {
      return res.status(404).json({
        status: "error",
        message: "Dokumentasi tidak ditemukan"
      });
    }

    const logValid = await cekKepemilikanLog(
      dokumentasi.id_log,
      req.user.id_user
    );

    if (!logValid) {
      return res.status(404).json({
        status: "error",
        message: "Dokumentasi tidak ditemukan"
      });
    }

    await dokumentasi.destroy();

    return res.status(200).json({
      status: "success",
      message: "Dokumentasi berhasil dihapus"
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menghapus dokumentasi"
    });
  }
};

module.exports = {
  createDokumentasi,
  getDokumentasi,
  searchDokumentasi,
  updateDokumentasi,
  deleteDokumentasi
};