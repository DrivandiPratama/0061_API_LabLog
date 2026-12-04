const {
  AlatBahan,
  SesiPraktikum,
  MataPraktikum
} = require("../models");

// Fungsi untuk mengecek kepemilikan sesi
const cekKepemilikanSesi = async (id_sesi, id_user) => {
  const sesi = await SesiPraktikum.findByPk(id_sesi);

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
const createAlatBahan = async (req, res) => {
  try {
    const { id_sesi, nama, jenis, jumlah, keterangan } = req.body;

    if (!id_sesi || !nama || !jenis) {
      return res.status(400).json({
        status: "error",
        message: "Sesi, nama, dan jenis wajib diisi"
      });
    }

    const sesiValid = await cekKepemilikanSesi(
      id_sesi,
      req.user.id_user
    );

    if (!sesiValid) {
      return res.status(404).json({
        status: "error",
        message: "Sesi praktikum tidak ditemukan"
      });
    }

    const alatBahan = await AlatBahan.create({
      id_sesi,
      nama,
      jenis,
      jumlah,
      keterangan
    });

    return res.status(201).json({
      status: "success",
      message: "Alat dan bahan berhasil ditambahkan",
      data: alatBahan
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menambahkan alat dan bahan"
    });
  }
};

// READ
const getAlatBahan = async (req, res) => {
  try {
    const { id_sesi } = req.params;

    const sesiValid = await cekKepemilikanSesi(
      id_sesi,
      req.user.id_user
    );

    if (!sesiValid) {
      return res.status(404).json({
        status: "error",
        message: "Sesi praktikum tidak ditemukan"
      });
    }

    const alatBahan = await AlatBahan.findAll({
      where: { id_sesi }
    });

    return res.status(200).json({
      status: "success",
      message: "Data alat dan bahan berhasil ditampilkan",
      data: alatBahan
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menampilkan alat dan bahan"
    });
  }
};

// UPDATE
const updateAlatBahan = async (req, res) => {
  try {
    const { id } = req.params;

    const alatBahan = await AlatBahan.findByPk(id);

    if (!alatBahan) {
      return res.status(404).json({
        status: "error",
        message: "Data alat dan bahan tidak ditemukan"
      });
    }

    const sesiValid = await cekKepemilikanSesi(
      alatBahan.id_sesi,
      req.user.id_user
    );

    if (!sesiValid) {
      return res.status(404).json({
        status: "error",
        message: "Data alat dan bahan tidak ditemukan"
      });
    }

    await alatBahan.update({
      nama: req.body.nama,
      jenis: req.body.jenis,
      jumlah: req.body.jumlah,
      keterangan: req.body.keterangan
    });

    return res.status(200).json({
      status: "success",
      message: "Alat dan bahan berhasil diperbarui",
      data: alatBahan
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal memperbarui alat dan bahan"
    });
  }
};

// DELETE
const deleteAlatBahan = async (req, res) => {
  try {
    const { id } = req.params;

    const alatBahan = await AlatBahan.findByPk(id);

    if (!alatBahan) {
      return res.status(404).json({
        status: "error",
        message: "Data alat dan bahan tidak ditemukan"
      });
    }

    const sesiValid = await cekKepemilikanSesi(
      alatBahan.id_sesi,
      req.user.id_user
    );

    if (!sesiValid) {
      return res.status(404).json({
        status: "error",
        message: "Data alat dan bahan tidak ditemukan"
      });
    }

    await alatBahan.destroy();

    return res.status(200).json({
      status: "success",
      message: "Alat dan bahan berhasil dihapus"
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: "Gagal menghapus alat dan bahan"
    });
  }
};

module.exports = {
  createAlatBahan,
  getAlatBahan,
  updateAlatBahan,
  deleteAlatBahan
};
