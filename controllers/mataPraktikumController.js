const { MataPraktikum } = require("../models");

const createMataPraktikum = async (req, res) => {
    try {
        const { nama_mata_praktikum, deskripsi } = req.body;

        if (!nama_mata_praktikum) {
            return res.status(400).json({
                status: "error",
                message: "Nama mata praktikum wajib diisi"
            });
        }

        const mataPraktikum = await MataPraktikum.create({
            id_user: req.user.id_user,
            nama_mata_praktikum,
            deskripsi
        });

        return res.status(201).json({
            status: "success",
            message: "Mata praktikum berhasil ditambahkan",
            data: mataPraktikum
        });

    } catch (error) {
        console.error("Create Mata Praktikum error:", error);

        return res.status(500).json({
            status: "error",
            message: "Terjadi kesalahan pada server"
        });
    }
};

const getMataPraktikum = async (req, res) => {
  try {
    const mataPraktikum = await MataPraktikum.findAll({
      where: {
        id_user: req.user.id_user
      }
    });

    return res.status(200).json({
      status: "success",
      message: "Data mata praktikum berhasil ditampilkan",
      data: mataPraktikum
    });

  } catch (error) {
    console.error("Get Mata Praktikum error:", error);

    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

const updateMataPraktikum = async (req, res) => {
  try {
    const { id } = req.params;
    const { nama_mata_praktikum, deskripsi } = req.body;

    const mataPraktikum = await MataPraktikum.findOne({
      where: {
        id_mata_praktikum: id,
        id_user: req.user.id_user
      }
    });

    if (!mataPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Mata praktikum tidak ditemukan"
      });
    }

    await mataPraktikum.update({
      nama_mata_praktikum,
      deskripsi
    });

    return res.status(200).json({
      status: "success",
      message: "Mata praktikum berhasil diperbarui",
      data: mataPraktikum
    });

  } catch (error) {
    console.error("Update Mata Praktikum error:", error);

    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

const deleteMataPraktikum = async (req, res) => {
  try {
    const { id } = req.params;

    const mataPraktikum = await MataPraktikum.findOne({
      where: {
        id_mata_praktikum: id,
        id_user: req.user.id_user
      }
    });

    if (!mataPraktikum) {
      return res.status(404).json({
        status: "error",
        message: "Mata praktikum tidak ditemukan"
      });
    }

    await mataPraktikum.destroy();

    return res.status(200).json({
      status: "success",
      message: "Mata praktikum berhasil dihapus"
    });

  } catch (error) {
    console.error("Delete Mata Praktikum error:", error);

    return res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan pada server"
    });
  }
};

module.exports = { createMataPraktikum, getMataPraktikum, updateMataPraktikum, deleteMataPraktikum };